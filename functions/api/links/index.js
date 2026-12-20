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

export async function onRequest({ request, env }) {
  if (request.method !== 'GET') {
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

  try {
    let allKeys = [];
    let cursor = undefined;
    let complete = false;

    do {
      const listOptions = cursor ? { cursor } : {};
      const result = await kv.list(listOptions);
      if (result.keys) {
        allKeys = allKeys.concat(result.keys);
      }
      cursor = result.cursor;
      complete = result.complete;
    } while (!complete);

    const links = await Promise.all(
      allKeys.map(async ({ key }) => {
        if (key.startsWith('hash:') || key === 'visitCount') {
          return null;
        }
        const value = await kv.get(key);
        if (!value) return null;
        try {
          const data = JSON.parse(value);
          if (data?.original) {
            return {
              slug: key,
              original: data.original,
              visits: typeof data.visits === 'number' ? data.visits : 0,
              note: typeof data.note === 'string' ? data.note : '',
              maxVisits: typeof data.maxVisits === 'number' ? data.maxVisits : null,
              expiresAt: data.expiresAt || null,
              createdAt: data.createdAt || null,
              updatedAt: data.updatedAt || null,
            };
          }
        } catch {
          return null;
        }
        return null;
      })
    );

    const validLinks = links.filter(Boolean).sort((a, b) => {
      const timeA = a.createdAt ? Date.parse(a.createdAt) : 0;
      const timeB = b.createdAt ? Date.parse(b.createdAt) : 0;
      if (timeB !== timeA) return timeB - timeA;
      return b.visits - a.visits;
    });

    return json(validLinks);
  } catch (err) {
    console.error(err);
    return json({ error: '获取链接列表失败' }, 500);
  }
}