const SESSION_COOKIE = 'eo_short_session';
const encoder = new TextEncoder();

function getKv(env) {
  return typeof my_kv !== 'undefined' ? my_kv : env?.my_kv;
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

async function sha256(str) {
  const buffer = await crypto.subtle.digest('SHA-256', encoder.encode(str));
  return Array.from(new Uint8Array(buffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(str.length / 4) * 4, '=');
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function toBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function timingSafeEqualStr(a, b) {
  const hashA = new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(String(a))));
  const hashB = new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(String(b))));
  let diff = 0;
  for (let i = 0; i < hashA.length; i++) {
    diff |= hashA[i] ^ hashB[i];
  }
  return diff === 0;
}

function getCookie(request, name) {
  const cookieHeader = request.headers.get('Cookie') || '';
  for (const pair of cookieHeader.split(';')) {
    const idx = pair.indexOf('=');
    if (idx === -1) continue;
    if (pair.slice(0, idx).trim() === name) {
      return pair.slice(idx + 1).trim();
    }
  }
  return null;
}

async function verifyAdmin(request, env) {
  const adminUser = env?.ADMIN_USERNAME;
  const adminPass = env?.ADMIN_PASSWORD;
  if (!adminUser || !adminPass) {
    return { ok: false, status: 503, error: '服务端尚未配置 ADMIN_USERNAME 或 ADMIN_PASSWORD 环境变量' };
  }

  const token = getCookie(request, SESSION_COOKIE);
  if (token) {
    const parts = token.split('.');
    if (parts.length === 2) {
      const [payloadB64, sigB64] = parts;
      const rawSecret = env.SESSION_SECRET
        ? `eo-short:${env.SESSION_SECRET}`
        : `eo-short:${adminUser}:${adminPass}`;
      const key = await crypto.subtle.importKey(
        'raw',
        encoder.encode(rawSecret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
      );
      const expectedSig = await crypto.subtle.sign('HMAC', key, encoder.encode(payloadB64));
      if (await timingSafeEqualStr(sigB64, toBase64Url(new Uint8Array(expectedSig)))) {
        try {
          const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadB64)));
          if (
            payload &&
            typeof payload.exp === 'number' &&
            payload.exp >= Date.now() &&
            (await timingSafeEqualStr(payload.u, adminUser))
          ) {
            return { ok: true, username: adminUser };
          }
        } catch {
          // Fall through
        }
      }
    }
  }

  const authHeader = request.headers.get('Authorization') || '';
  if (authHeader.startsWith('Basic ')) {
    try {
      const decoded = atob(authHeader.slice(6).trim());
      const sep = decoded.indexOf(':');
      if (sep !== -1) {
        const userOk = await timingSafeEqualStr(decoded.slice(0, sep), adminUser);
        const passOk = await timingSafeEqualStr(decoded.slice(sep + 1), adminPass);
        if (userOk && passOk) {
          return { ok: true, username: adminUser };
        }
      }
    } catch {
      // Invalid base64
    }
  }

  return { ok: false, status: 401, error: '未授权，请先使用管理员账号登录' };
}

function normalizeUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 4096) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function parseMaxVisits(raw) {
  if (raw === null || raw === '') return { ok: true, value: null };
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 1 || num > 100000000) {
    return { ok: false, error: '访问次数上限必须是大于等于 1 的整数。' };
  }
  return { ok: true, value: num };
}

function parseExpiresAt(raw) {
  if (raw === null || raw === '') return { ok: true, value: null };
  const ms = Date.parse(String(raw));
  if (Number.isNaN(ms)) {
    return { ok: false, error: '有效期格式无效。' };
  }
  if (ms <= Date.now()) {
    return { ok: false, error: '有效期必须晚于当前时间。' };
  }
  return { ok: true, value: new Date(ms).toISOString() };
}

export async function onRequest({ request, env }) {
  if (request.method !== 'POST' && request.method !== 'PUT' && request.method !== 'PATCH') {
    return json({ error: '请求方法不允许' }, 405);
  }

  const auth = await verifyAdmin(request, env);
  if (!auth.ok) {
    return json({ error: auth.error }, auth.status);
  }

  const kv = getKv(env);
  if (!kv) {
    return json({ error: '未绑定 KV 数据库 (my_kv)' }, 500);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: '无效的请求格式' }, 400);
  }

  const slug = typeof body?.slug === 'string' ? body.slug.trim() : '';
  if (!slug) {
    return json({ error: '短链接标识是必需的' }, 400);
  }

  const existingStr = await kv.get(slug);
  if (!existingStr) {
    return json({ error: '未找到该短链接' }, 404);
  }

  let existing;
  try {
    existing = JSON.parse(existingStr);
  } catch {
    return json({ error: '短链接数据格式异常' }, 500);
  }

  const nextUrl = body?.url !== undefined ? normalizeUrl(body.url) : existing.original;
  if (!nextUrl) {
    return json({ error: '请输入有效的 http:// 或 https:// 长链接' }, 400);
  }

  let nextMaxVisits = typeof existing.maxVisits === 'number' ? existing.maxVisits : null;
  if (body?.maxVisits !== undefined) {
    const parsed = parseMaxVisits(body.maxVisits);
    if (!parsed.ok) return json({ error: parsed.error }, 400);
    nextMaxVisits = parsed.value;
  }

  let nextExpiresAt = existing.expiresAt || null;
  if (body?.expiresAt !== undefined) {
    const parsed = parseExpiresAt(body.expiresAt);
    if (!parsed.ok) return json({ error: parsed.error }, 400);
    nextExpiresAt = parsed.value;
  }

  const nextNote =
    body?.note !== undefined
      ? String(body.note).trim().slice(0, 120)
      : (typeof existing.note === 'string' ? existing.note : '');

  const updated = {
    ...existing,
    original: nextUrl,
    note: nextNote,
    maxVisits: nextMaxVisits,
    expiresAt: nextExpiresAt,
    updatedAt: new Date().toISOString(),
  };

  await kv.put(slug, JSON.stringify(updated));

  if (existing.original && existing.original !== nextUrl) {
    const oldHash = await sha256(existing.original);
    const oldMapped = await kv.get(`hash:${oldHash}`);
    if (oldMapped === slug) {
      await kv.delete(`hash:${oldHash}`);
    }
    const newHash = await sha256(nextUrl);
    await kv.put(`hash:${newHash}`, slug);
  }

  return json({ slug, ...updated });
}
