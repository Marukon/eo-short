const SESSION_COOKIE = 'eo_short_session';
const RESERVED_SLUGS = new Set(['api', 'assets', 'favicon.ico', 'robots.txt', 'sitemap.xml']);
const SLUG_ALPHABET = '23456789abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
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

  // 1. Check signed session cookie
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
          // Fall through to Basic Auth check
        }
      }
    }
  }

  // 2. Check HTTP Basic Auth for API callers
  const authHeader = request.headers.get('Authorization') || '';
  if (authHeader.startsWith('Basic ')) {
    try {
      const decoded = atob(authHeader.slice(6).trim());
      const sep = decoded.indexOf(':');
      if (sep !== -1) {
        const user = decoded.slice(0, sep);
        const pass = decoded.slice(sep + 1);
        const userOk = await timingSafeEqualStr(user, adminUser);
        const passOk = await timingSafeEqualStr(pass, adminPass);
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

function generateRandomSlug(length = 6) {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let result = '';
  for (let i = 0; i < length; i++) {
    result += SLUG_ALPHABET[bytes[i] % SLUG_ALPHABET.length];
  }
  return result;
}

function parseMaxVisits(raw) {
  if (raw === undefined || raw === null || raw === '') return { ok: true, value: null };
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 1 || num > 100000000) {
    return { ok: false, error: '访问次数上限必须是大于等于 1 的整数。' };
  }
  return { ok: true, value: num };
}

function parseExpiresAt(raw) {
  if (raw === undefined || raw === null || raw === '') return { ok: true, value: null };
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
  if (request.method !== 'POST') {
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

  const url = normalizeUrl(body?.url);
  if (!url) {
    return json({ error: '请输入有效的 http:// 或 https:// 长链接' }, 400);
  }

  const maxVisitsParsed = parseMaxVisits(body?.maxVisits);
  if (!maxVisitsParsed.ok) {
    return json({ error: maxVisitsParsed.error }, 400);
  }
  const maxVisits = maxVisitsParsed.value;

  const expiresAtParsed = parseExpiresAt(body?.expiresAt);
  if (!expiresAtParsed.ok) {
    return json({ error: expiresAtParsed.error }, 400);
  }
  const expiresAt = expiresAtParsed.value;

  const customSlug = typeof body?.slug === 'string' ? body.slug.trim() : '';
  const note = typeof body?.note === 'string' ? body.note.trim().slice(0, 120) : '';
  const adminPath = env?.ADMIN_PATH;

  // Reuse existing active short link only when no custom slug or custom rules are requested
  const urlHash = await sha256(url);
  const existingSlug = await kv.get(`hash:${urlHash}`);
  if (existingSlug && !customSlug && !note && maxVisits === null && expiresAt === null) {
    const existingLinkData = await kv.get(existingSlug);
    if (existingLinkData) {
      try {
        const parsed = JSON.parse(existingLinkData);
        const isExpired = parsed?.expiresAt && Date.now() >= Date.parse(parsed.expiresAt);
        const isExhausted =
          typeof parsed?.maxVisits === 'number' &&
          parsed.maxVisits > 0 &&
          (parsed.visits || 0) >= parsed.maxVisits;
        if (parsed?.original === url && !isExpired && !isExhausted) {
          return json({
            slug: existingSlug,
            ...parsed,
            maxVisits: typeof parsed.maxVisits === 'number' ? parsed.maxVisits : null,
            expiresAt: parsed.expiresAt || null,
            reused: true,
          });
        }
      } catch {
        // Ignore corrupt value and continue creating a new slug
      }
    }
  }

  let slug = customSlug;
  if (slug) {
    if (RESERVED_SLUGS.has(slug.toLowerCase()) || (adminPath && slug === adminPath)) {
      return json({ error: '此短链接为系统保留名称，请更换其他名称。' }, 409);
    }
    if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(slug)) {
      return json({ error: '自定义短链接需以字母或数字开头，仅支持字母、数字、连字符和下划线（最长 64 位）。' }, 400);
    }
    const existing = await kv.get(slug);
    if (existing) {
      return json({ error: '此自定义短链接已被使用，请更换其他名称。' }, 409);
    }
  } else {
    let attempts = 0;
    do {
      const length = attempts >= 8 ? 8 : 6;
      slug = generateRandomSlug(length);
      attempts++;
      if (attempts > 20) {
        return json({ error: '生成唯一短链接失败，请重试' }, 500);
      }
    } while (
      RESERVED_SLUGS.has(slug.toLowerCase()) ||
      (adminPath && slug === adminPath) ||
      (await kv.get(slug))
    );
  }

  const now = new Date().toISOString();
  const linkData = {
    original: url,
    visits: 0,
    note,
    maxVisits,
    expiresAt,
    createdAt: now,
  };

  await kv.put(slug, JSON.stringify(linkData));
  await kv.put(`hash:${urlHash}`, slug);

  return json({ slug, ...linkData, reused: false }, 201);
}