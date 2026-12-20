const SESSION_COOKIE = 'eo_short_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const encoder = new TextEncoder();

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  });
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

async function signSession(username, env) {
  const payload = { u: username, exp: Date.now() + SESSION_TTL_MS };
  const payloadB64 = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const rawSecret = env.SESSION_SECRET
    ? `eo-short:${env.SESSION_SECRET}`
    : `eo-short:${env.ADMIN_USERNAME}:${env.ADMIN_PASSWORD}`;
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(rawSecret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(payloadB64));
  return `${payloadB64}.${toBase64Url(new Uint8Array(sig))}`;
}

function isHttpsRequest(request) {
  const proto = request.headers.get('x-forwarded-proto');
  if (proto) return proto.split(',')[0].trim() === 'https';
  try {
    return new URL(request.url).protocol === 'https:';
  } catch {
    return true;
  }
}

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') {
    return json({ error: '请求方法不允许' }, 405);
  }

  const adminUser = env?.ADMIN_USERNAME;
  const adminPass = env?.ADMIN_PASSWORD;

  if (!adminUser || !adminPass) {
    return json(
      { error: '服务端尚未配置 ADMIN_USERNAME 或 ADMIN_PASSWORD 环境变量' },
      503
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: '无效的请求格式' }, 400);
  }

  const username = typeof body?.username === 'string' ? body.username.trim() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!username || !password) {
    return json({ error: '请输入用户名和密码' }, 400);
  }

  const userOk = await timingSafeEqualStr(username, adminUser);
  const passOk = await timingSafeEqualStr(password, adminPass);

  if (!userOk || !passOk) {
    return json({ error: '用户名或密码错误' }, 401);
  }

  const token = await signSession(adminUser, env);
  const maxAge = Math.floor(SESSION_TTL_MS / 1000);
  const secureAttr = isHttpsRequest(request) ? '; Secure' : '';
  const cookie = `${SESSION_COOKIE}=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${maxAge}${secureAttr}`;

  return json(
    { authenticated: true, username: adminUser },
    200,
    { 'Set-Cookie': cookie }
  );
}
