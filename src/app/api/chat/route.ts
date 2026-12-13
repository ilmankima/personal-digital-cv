import { NextRequest } from 'next/server';
import { buildServerSystemPrompt, containsPromptInjection } from '@/lib/prompt';
import { matchLocalIntent, type TerminalLang } from '@/lib/intent';
import { enforceRateLimit, getClientIp } from '@/lib/rateLimit';

interface ClientMessage {
  role: 'user' | 'assistant';
  content: string;
}

function isAllowedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const reqHost = req.headers.get('host') || '';
    if (originHost === reqHost) return true;
    const configuredSite = process.env.NEXT_PUBLIC_SITE_URL;
    if (configuredSite) {
      const configuredHost = new URL(configuredSite).host;
      if (originHost === configuredHost) return true;
    }
    return false;
  } catch {
    return false;
  }
}

function sanitizeText(text: string): string {
  return text.replace(/[<>]/g, '');
}

export async function POST(req: NextRequest) {
  if (!isAllowedOrigin(req)) {
    return Response.json(
      { error: 'Origin tidak diizinkan.' },
      { status: 403 }
    );
  }

  const ip = getClientIp(req.headers);
  const limit = await enforceRateLimit('chat', ip, {
    perMinute: 10,
    perDay: 60,
  });

  if (!limit.allowed) {
    return Response.json(
      {
        error:
          limit.reason === 'minute_limit'
            ? 'Batas 10 permintaan AI per menit tercapai. Gunakan perintah lokal atau tunggu sebentar.'
            : 'Batas 60 permintaan AI per hari tercapai. Gunakan perintah lokal (help, projects, skills, contact).',
        retryAfterSeconds: limit.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(limit.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Payload JSON tidak valid.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'Format request tidak valid.' }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const lang: TerminalLang = record.lang === 'en' ? 'en' : 'id';

  if (!Array.isArray(record.messages) || record.messages.length === 0) {
    return Response.json(
      { error: 'Daftar pesan tidak boleh kosong.' },
      { status: 400 }
    );
  }

  // Strip any system messages from client; keep only valid user/assistant turns up to 10
  const sanitizedMessages: ClientMessage[] = [];
  for (const rawMsg of record.messages.slice(-10)) {
    if (!rawMsg || typeof rawMsg !== 'object') continue;
    const msg = rawMsg as Record<string, unknown>;
    if (msg.role !== 'user' && msg.role !== 'assistant') continue;
    if (typeof msg.content !== 'string') continue;
    const trimmed = msg.content.trim();
    if (!trimmed) continue;
    if (trimmed.length > 500) {
      return Response.json(
        { error: 'Panjang pesan maksimal 500 karakter.' },
        { status: 400 }
      );
    }
    sanitizedMessages.push({ role: msg.role, content: trimmed });
  }

  const lastMessage = sanitizedMessages[sanitizedMessages.length - 1];
  if (!lastMessage || lastMessage.role !== 'user') {
    return Response.json(
      { error: 'Pesan terakhir harus berasal dari user.' },
      { status: 400 }
    );
  }

  // Reject prompt-injection attempts immediately without leaking system context
  if (containsPromptInjection(lastMessage.content)) {
    const refusal = matchLocalIntent(lastMessage.content, lang);
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ text: refusal })}\n\n`)
        );
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        controller.close();
      },
    });
    return new Response(stream, {
      status: 200,
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
      },
    });
  }

  const apiKey = process.env.LLM_API_KEY?.trim();
  const baseUrl = (process.env.LLM_BASE_URL?.trim() || 'https://api.groq.com/openai/v1').replace(
    /\/$/,
    ''
  );
  const model = process.env.LLM_MODEL?.trim() || 'llama-3.3-70b-versatile';

  if (!apiKey) {
    return Response.json(
      {
        error: 'LLM_API_KEY belum dikonfigurasi.',
        offlineFallback: matchLocalIntent(lastMessage.content, lang),
      },
      { status: 503 }
    );
  }

  const systemPrompt = buildServerSystemPrompt(lang);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 350,
        stream: true,
        messages: [
          { role: 'system', content: systemPrompt },
          ...sanitizedMessages,
        ],
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!upstream.ok || !upstream.body) {
      return Response.json(
        { error: `Penyedia AI mengembalikan status ${upstream.status}.` },
        { status: 502 }
      );
    }

    const upstreamReader = upstream.body.getReader();
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(streamController) {
        let buffer = '';
        try {
          while (true) {
            const { value, done } = await upstreamReader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() ?? '';

            for (const line of lines) {
              const trimmedLine = line.trim();
              if (!trimmedLine.startsWith('data:')) continue;
              const payload = trimmedLine.slice(5).trim();
              if (payload === '[DONE]') {
                streamController.enqueue(encoder.encode('data: [DONE]\n\n'));
                continue;
              }
              try {
                const parsed = JSON.parse(payload) as {
                  choices?: { delta?: { content?: string } }[];
                };
                const delta = parsed.choices?.[0]?.delta?.content;
                if (typeof delta === 'string' && delta.length > 0) {
                  const safeDelta = sanitizeText(delta);
                  streamController.enqueue(
                    encoder.encode(`data: ${JSON.stringify({ text: safeDelta })}\n\n`)
                  );
                }
              } catch {
                // Ignore malformed SSE keepalive frames
              }
            }
          }
          streamController.enqueue(encoder.encode('data: [DONE]\n\n'));
          streamController.close();
        } catch (err) {
          streamController.error(err);
        }
      },
      cancel() {
        upstreamReader.cancel().catch(() => undefined);
      },
    });

    return new Response(stream, {
      status: 200,
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
      },
    });
  } catch {
    clearTimeout(timeoutId);
    return Response.json(
      { error: 'Koneksi ke penyedia AI gagal atau melebihi batas waktu.' },
      { status: 502 }
    );
  }
}
