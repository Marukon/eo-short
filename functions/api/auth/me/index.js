const SESSION_COOKIE = 'eo_short_session';
const encoder = new TextEncoder();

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
  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === name) {
      return pair.slice(idx + 1).trim();
    }
  }
  return null;
}

async function verifySession(token, env) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;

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
  const expectedSig = await crypto.subtle.sign('HMAC', key, encoder.encode(payloadB64));
  const expectedB64 = toBase64Url(new Uint8Array(expectedSig));
  if (!(await timingSafeEqualStr(sigB64, expectedB64))) return null;

  try {
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadB64)));
    if (!payload || typeof payload.exp !== 'number' || payload.exp < Date.now()) {
      return null;
    }
    if (!(await timingSafeEqualStr(payload.u, env.ADMIN_USERNAME))) {
      return null;
    }
    return payload.u;
  } catch {
    return null;
  }
}

export async function onRequest({ request, env }) {
  const adminUser = env?.ADMIN_USERNAME;
  const adminPass = env?.ADMIN_PASSWORD;

  if (!adminUser || !adminPass) {
    return json({ authenticated: false, configured: false });
  }

  const token = getCookie(request, SESSION_COOKIE);
  const username = await verifySession(token, env);

  if (!username) {
    return json({ authenticated: false, configured: true });
  }

  return json({ authenticated: true, configured: true, username });
}
