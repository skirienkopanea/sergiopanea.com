// Shared helpers for the /linkedin/* Pages Functions.
//
// Environment (Cloudflare Pages > Settings > Variables and secrets):
//   LINKEDIN_CLIENT_ID, LINKEDIN_CLIENT_SECRET  from the LinkedIn developer app
//   TOKEN_ENCRYPTION_KEY                        32 random bytes, base64
//   QUEUE_KEY                                   long random string, also stored in Claude's environment
//   ACCESS_TEAM_DOMAIN                          e.g. sergiopanea.cloudflareaccess.com
//   ACCESS_AUD                                  the Access application's audience tag
//   OWNER_EMAIL                                 the only email allowed through Access
// Bindings:
//   LINKEDIN_KV                                 KV namespace

export const SITE = 'https://sergiopanea.com';
export const REDIRECT_URI = `${SITE}/linkedin/callback`;
export const LINKEDIN_VERSION = '202611';
const PENDING_TTL = 24 * 60 * 60; // seconds

// ---------- responses ----------

export function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

export function page(title, bodyHtml, status = 200) {
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escapeHtml(title)}</title>
<style>
  :root { color-scheme: dark; }
  body { margin: 0; background: #0b0f0c; color: #d7e0d9; font: 15px/1.5 ui-monospace, Menlo, Consolas, monospace; }
  main { max-width: 640px; margin: 0 auto; padding: 24px 16px 48px; }
  h1 { color: #39FF88; font-size: 20px; }
  pre { white-space: pre-wrap; word-wrap: break-word; background: #121814; border: 1px solid #243028; padding: 14px; border-radius: 6px; font: inherit; }
  button { width: 100%; padding: 16px; font: inherit; font-size: 17px; font-weight: bold; background: #39FF88; color: #0b0f0c; border: 0; border-radius: 6px; }
  a { color: #39FF88; }
  .muted { color: #8a9a8f; }
  .error { color: #ff6b6b; }
</style></head>
<body><main>${bodyHtml}</main></body></html>`;
  return new Response(html, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-frame-options': 'DENY',
      'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self' https://www.linkedin.com; frame-ancestors 'none'",
      // same-origin, not no-referrer: with no-referrer, browsers send "Origin: null" on the
      // Post now form, and the confirm page's origin check refuses the tap.
      'referrer-policy': 'same-origin',
    },
  });
}

// ---------- auth ----------

function timingSafeEqual(a, b) {
  const enc = new TextEncoder();
  const x = enc.encode(a);
  const y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
}

// For calls from the /post skill. The queue key can only queue posts, never publish.
export function checkQueueKey(request, env) {
  const header = request.headers.get('authorization') || '';
  const key = header.startsWith('Bearer ') ? header.slice(7) : '';
  return Boolean(env.QUEUE_KEY && key && timingSafeEqual(key, env.QUEUE_KEY));
}

function b64urlToBytes(s) {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4);
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

// For pages only Sergio may open. Cloudflare Access sits in front of them; this checks
// its signed JWT as well, so the pages stay closed even if Access is misconfigured.
export async function checkOwner(request, env) {
  const token = request.headers.get('cf-access-jwt-assertion');
  if (!token || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD || !env.OWNER_EMAIL) return false;
  try {
    const [h, p, sig] = token.split('.');
    const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(h)));
    const payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(p)));
    if (header.alg !== 'RS256') return false;

    const certs = await fetch(`https://${env.ACCESS_TEAM_DOMAIN}/cdn-cgi/access/certs`, {
      cf: { cacheTtl: 3600 },
    }).then((r) => r.json());
    const jwk = (certs.keys || []).find((k) => k.kid === header.kid);
    if (!jwk) return false;

    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64urlToBytes(sig), new TextEncoder().encode(`${h}.${p}`));
    if (!ok) return false;

    const now = Math.floor(Date.now() / 1000);
    const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    return (
      aud.includes(env.ACCESS_AUD) &&
      payload.iss === `https://${env.ACCESS_TEAM_DOMAIN}` &&
      payload.exp > now &&
      String(payload.email || '').toLowerCase() === env.OWNER_EMAIL.toLowerCase()
    );
  } catch {
    return false;
  }
}

// True when a POST comes from a page on this site. Origin is the main check; Sec-Fetch-Site
// covers browsers that send "Origin: null" (for example under a no-referrer policy).
export function isSameOrigin(request) {
  const origin = request.headers.get('origin');
  if (origin === SITE) return true;
  if (origin && origin !== 'null') return false;
  return request.headers.get('sec-fetch-site') === 'same-origin';
}

export function forbidden() {
  return page('Not allowed', '<h1>Not allowed</h1><p>This page is private.</p>', 403);
}

// ---------- token storage (AES-GCM encrypted in KV) ----------

async function aesKey(env) {
  const raw = Uint8Array.from(atob(env.TOKEN_ENCRYPTION_KEY), (c) => c.charCodeAt(0));
  return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

export async function saveToken(env, { accessToken, expiresIn, personSub, name }) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const enc = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aesKey(env), new TextEncoder().encode(accessToken));
  const record = {
    iv: btoa(String.fromCharCode(...iv)),
    data: btoa(String.fromCharCode(...new Uint8Array(enc))),
    personSub,
    name,
    expiresAt: Date.now() + expiresIn * 1000,
    connectedAt: Date.now(),
  };
  await env.LINKEDIN_KV.put('token', JSON.stringify(record));
  return record;
}

export async function tokenInfo(env) {
  const raw = await env.LINKEDIN_KV.get('token');
  if (!raw) return { connected: false, daysLeft: 0 };
  const rec = JSON.parse(raw);
  const msLeft = rec.expiresAt - Date.now();
  return {
    connected: msLeft > 0,
    name: rec.name,
    expiresAt: new Date(rec.expiresAt).toISOString(),
    daysLeft: Math.max(0, Math.floor(msLeft / 86400000)),
    record: rec,
  };
}

export async function loadAccessToken(env) {
  const info = await tokenInfo(env);
  if (!info.connected) return null;
  const rec = info.record;
  const iv = Uint8Array.from(atob(rec.iv), (c) => c.charCodeAt(0));
  const data = Uint8Array.from(atob(rec.data), (c) => c.charCodeAt(0));
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await aesKey(env), data);
  return { accessToken: new TextDecoder().decode(plain), personSub: rec.personSub };
}

// ---------- pending posts ----------

export function randomId(bytes = 16) {
  return [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function sha256(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function getPost(env, id) {
  if (!/^[0-9a-f]{32}$/.test(id || '')) return null;
  const raw = await env.LINKEDIN_KV.get(`post:${id}`);
  return raw ? JSON.parse(raw) : null;
}

export async function putPost(env, post) {
  // Pending posts expire after 24 hours; finished ones are kept 30 days for the status check.
  const ttl = post.status === 'pending' ? PENDING_TTL : 30 * 86400;
  await env.LINKEDIN_KV.put(`post:${post.id}`, JSON.stringify(post), { expirationTtl: ttl });
}

export function postUrl(urn) {
  return `https://www.linkedin.com/feed/update/${urn}/`;
}
