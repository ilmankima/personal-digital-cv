export interface RateLimitResult {
  allowed: boolean;
  remainingMinute: number;
  remainingDay: number;
  retryAfterSeconds: number;
  reason?: 'minute_limit' | 'day_limit';
  backend: 'upstash' | 'memory';
}

interface MemoryWindow {
  count: number;
  expiresAt: number;
}

const memoryStore = new Map<string, MemoryWindow>();

function checkMemoryBucket(
  key: string,
  limit: number,
  windowSeconds: number
): { count: number; ttl: number } {
  const now = Date.now();
  const existing = memoryStore.get(key);

  if (!existing || existing.expiresAt <= now) {
    const expiresAt = now + windowSeconds * 1000;
    memoryStore.set(key, { count: 1, expiresAt });
    // Prune stale keys occasionally to prevent unbounded growth
    if (memoryStore.size > 2000) {
      for (const [k, v] of memoryStore.entries()) {
        if (v.expiresAt <= now) memoryStore.delete(k);
      }
    }
    return { count: 1, ttl: windowSeconds };
  }

  existing.count += 1;
  memoryStore.set(key, existing);
  const ttl = Math.max(1, Math.ceil((existing.expiresAt - now) / 1000));
  return { count: existing.count, ttl };
}

async function checkUpstashBucket(
  url: string,
  token: string,
  key: string,
  limit: number,
  windowSeconds: number
): Promise<{ count: number; ttl: number }> {
  const endpoint = `${url.replace(/\/$/, '')}/pipeline`;
  const commands = [
    ['INCR', key],
    ['TTL', key],
  ];

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Upstash error: ${res.status}`);
  }

  const data = (await res.json()) as { result: number }[];
  const count = Number(data[0]?.result ?? 1);
  let ttl = Number(data[1]?.result ?? -1);

  if (count === 1 || ttl < 0) {
    await fetch(`${url.replace(/\/$/, '')}/expire/${encodeURIComponent(key)}/${windowSeconds}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    ttl = windowSeconds;
  }

  return { count, ttl: Math.max(1, ttl) };
}

export async function enforceRateLimit(
  namespace: 'chat' | 'contact',
  ip: string,
  limits = { perMinute: 10, perDay: 60 }
): Promise<RateLimitResult> {
  const safeIp = ip.replace(/[^a-zA-Z0-9:._-]/g, '_').slice(0, 80) || 'unknown';
  const now = new Date();
  const minuteBucket = `${Math.floor(now.getTime() / 60000)}`;
  const dayBucket = now.toISOString().slice(0, 10);

  const minKey = `rl:${namespace}:${safeIp}:m:${minuteBucket}`;
  const dayKey = `rl:${namespace}:${safeIp}:d:${dayBucket}`;

  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (upstashUrl && upstashToken) {
    try {
      const [minRes, dayRes] = await Promise.all([
        checkUpstashBucket(upstashUrl, upstashToken, minKey, limits.perMinute, 60),
        checkUpstashBucket(upstashUrl, upstashToken, dayKey, limits.perDay, 86400),
      ]);

      if (minRes.count > limits.perMinute) {
        return {
          allowed: false,
          remainingMinute: 0,
          remainingDay: Math.max(0, limits.perDay - dayRes.count),
          retryAfterSeconds: minRes.ttl,
          reason: 'minute_limit',
          backend: 'upstash',
        };
      }

      if (dayRes.count > limits.perDay) {
        return {
          allowed: false,
          remainingMinute: Math.max(0, limits.perMinute - minRes.count),
          remainingDay: 0,
          retryAfterSeconds: dayRes.ttl,
          reason: 'day_limit',
          backend: 'upstash',
        };
      }

      return {
        allowed: true,
        remainingMinute: Math.max(0, limits.perMinute - minRes.count),
        remainingDay: Math.max(0, limits.perDay - dayRes.count),
        retryAfterSeconds: 0,
        backend: 'upstash',
      };
    } catch {
      // Fallback cleanly to in-memory limiter if Upstash is temporarily unreachable
    }
  }

  const minMem = checkMemoryBucket(minKey, limits.perMinute, 60);
  const dayMem = checkMemoryBucket(dayKey, limits.perDay, 86400);

  if (minMem.count > limits.perMinute) {
    return {
      allowed: false,
      remainingMinute: 0,
      remainingDay: Math.max(0, limits.perDay - dayMem.count),
      retryAfterSeconds: minMem.ttl,
      reason: 'minute_limit',
      backend: 'memory',
    };
  }

  if (dayMem.count > limits.perDay) {
    return {
      allowed: false,
      remainingMinute: Math.max(0, limits.perMinute - minMem.count),
      remainingDay: 0,
      retryAfterSeconds: dayMem.ttl,
      reason: 'day_limit',
      backend: 'memory',
    };
  }

  return {
    allowed: true,
    remainingMinute: Math.max(0, limits.perMinute - minMem.count),
    remainingDay: Math.max(0, limits.perDay - dayMem.count),
    retryAfterSeconds: 0,
    backend: 'memory',
  };
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return '127.0.0.1';
}
