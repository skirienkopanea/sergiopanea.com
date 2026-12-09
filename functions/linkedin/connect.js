// GET /linkedin/connect — start the LinkedIn sign-in. Private: Cloudflare Access + owner check.
import { checkOwner, forbidden, randomId, REDIRECT_URI } from '../../lib/linkedin-server.js';

export async function onRequestGet({ request, env }) {
  if (!(await checkOwner(request, env))) return forbidden();

  const state = randomId();
  await env.LINKEDIN_KV.put(`state:${state}`, '1', { expirationTtl: 600 });

  const url = new URL('https://www.linkedin.com/oauth/v2/authorization');
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('client_id', env.LINKEDIN_CLIENT_ID);
  url.searchParams.set('redirect_uri', REDIRECT_URI);
  url.searchParams.set('state', state);
  url.searchParams.set('scope', 'openid profile w_member_social');
  return Response.redirect(url.toString(), 302);
}
