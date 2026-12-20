// GET /linkedin/callback — LinkedIn sends the browser back here after sign-in.
// Exchanges the code for a 60-day token and stores it encrypted. Private: Access + owner check.
import { checkOwner, forbidden, page, escapeHtml, saveToken, REDIRECT_URI } from '../../lib/linkedin-server.js';

export async function onRequestGet({ request, env }) {
  if (!(await checkOwner(request, env))) return forbidden();

  const params = new URL(request.url).searchParams;
  const state = params.get('state') || '';
  const code = params.get('code');
  if (params.get('error')) {
    return page('Not connected', `<h1>Not connected</h1><p class="error">${escapeHtml(params.get('error_description') || params.get('error'))}</p>`, 400);
  }
  if (!/^[0-9a-f]{32}$/.test(state) || !(await env.LINKEDIN_KV.get(`state:${state}`)) || !code) {
    return page('Link expired', '<h1>Link expired</h1><p>Start again from <a href="/linkedin/connect">/linkedin/connect</a>.</p>', 400);
  }
  await env.LINKEDIN_KV.delete(`state:${state}`);

  const tokenRes = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
      client_id: env.LINKEDIN_CLIENT_ID,
      client_secret: env.LINKEDIN_CLIENT_SECRET,
    }),
  });
  const token = await tokenRes.json().catch(() => ({}));
  if (!tokenRes.ok || !token.access_token) {
    return page('Not connected', `<h1>Not connected</h1><p class="error">LinkedIn refused the sign-in (${tokenRes.status}).</p>`, 502);
  }

  const me = await fetch('https://api.linkedin.com/v2/userinfo', {
    headers: { authorization: `Bearer ${token.access_token}` },
  }).then((r) => r.json()).catch(() => ({}));
  if (!me.sub) return page('Not connected', '<h1>Not connected</h1><p class="error">Could not read your LinkedIn profile id.</p>', 502);

  const rec = await saveToken(env, {
    accessToken: token.access_token,
    expiresIn: token.expires_in || 5184000,
    personSub: me.sub,
    name: me.name || '',
  });
  const expires = new Date(rec.expiresAt).toISOString().slice(0, 10);
  return page('Connected', `<h1>Connected</h1><p>Posting as <b>${escapeHtml(rec.name)}</b> until <b>${expires}</b>.</p><p class="muted">Tell your assistant you reconnected, so it can move the renewal reminder.</p>`);
}
