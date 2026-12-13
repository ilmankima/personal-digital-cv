import { NextRequest } from 'next/server';
import { profileData } from '@/data/portfolioData';
import { enforceRateLimit, getClientIp } from '@/lib/rateLimit';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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

export async function POST(req: NextRequest) {
  if (!isAllowedOrigin(req)) {
    return Response.json({ error: 'Origin tidak diizinkan.' }, { status: 403 });
  }

  const ip = getClientIp(req.headers);
  const limit = await enforceRateLimit('contact', ip, {
    perMinute: 5,
    perDay: 20,
  });

  if (!limit.allowed) {
    return Response.json(
      {
        error: `Terlalu banyak pengiriman pesan. Silakan coba lagi dalam ${limit.retryAfterSeconds} detik.`,
      },
      {
        status: 429,
        headers: { 'Retry-After': String(limit.retryAfterSeconds) },
      }
    );
  }

  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return Response.json({ error: 'Data formulir tidak valid.' }, { status: 400 });
  }

  // Honeypot anti-spam check
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return Response.json({ ok: true, mode: 'filtered' }, { status: 200 });
  }

  // Timing anti-spam check (bots submit in < 1.2s)
  if (typeof body.startedAt === 'number') {
    const elapsed = Date.now() - body.startedAt;
    if (elapsed >= 0 && elapsed < 1200) {
      return Response.json(
        { error: 'Pengiriman terlalu cepat. Mohon tunggu sebentar lalu kirim ulang.' },
        { status: 400 }
      );
    }
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = 'Nama minimal 2 karakter dan maksimal 100 karakter.';
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    fieldErrors.email = 'Masukkan alamat email yang valid (contoh: nama@domain.com).';
  }
  if (subject.length < 3 || subject.length > 160) {
    fieldErrors.subject = 'Subjek minimal 3 karakter agar tujuan pesan jelas.';
  }
  if (message.length < 10 || message.length > 2000) {
    fieldErrors.message = 'Isi pesan minimal 10 karakter (maksimal 2000 karakter).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return Response.json(
      { error: 'Mohon periksa kembali kolom yang ditandai.', fieldErrors },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profileData.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    'Portfolio Contact <onboarding@resend.dev>';
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (resendKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Contact] ${subject}`,
          text: `Nama: ${name}\nEmail: ${email}\nSubjek: ${subject}\n\nPesan:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return Response.json(
          { error: 'Layanan pengiriman email gagal memproses pesan. Coba lagi atau kirim langsung ke ilmankima@gmail.com.' },
          { status: 502 }
        );
      }

      return Response.json(
        {
          ok: true,
          mode: 'resend',
          message: `Pesan Anda telah diteruskan ke ${toEmail}. Terima kasih telah menghubungi Muhammad Ilman Khakima.`,
        },
        { status: 200 }
      );
    } catch {
      return Response.json(
        { error: 'Koneksi layanan email gagal. Silakan coba lagi sebentar.' },
        { status: 502 }
      );
    }
  }

  if (webhookUrl) {
    try {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          sentAt: new Date().toISOString(),
        }),
      });
      if (!hookRes.ok) {
        return Response.json(
          { error: 'Webhook kontak gagal menerima pesan.' },
          { status: 502 }
        );
      }
      return Response.json(
        {
          ok: true,
          mode: 'webhook',
          message: 'Pesan berhasil dikirim melalui saluran kontak.',
        },
        { status: 200 }
      );
    } catch {
      return Response.json(
        { error: 'Gagal menghubungi webhook kontak.' },
        { status: 502 }
      );
    }
  }

  return Response.json(
    {
      ok: true,
      mode: 'local-validated',
      message: `Pesan tervalidasi untuk ${toEmail} (mode lokal aktif — tambahkan RESEND_API_KEY di .env untuk pengiriman email otomatis, atau klik Email langsung).`,
    },
    { status: 200 }
  );
}
