// GET /linkedin/token — called by the /post skill: is LinkedIn connected, and for how long.
import { checkQueueKey, json, tokenInfo, SITE } from '../../lib/linkedin-server.js';

export async function onRequestGet({ request, env }) {
  if (!checkQueueKey(request, env)) return json({ error: 'unauthorized' }, 401);
  const t = await tokenInfo(env);
  return json({ connected: t.connected, name: t.name || null, daysLeft: t.daysLeft, expiresAt: t.expiresAt || null, reconnectUrl: `${SITE}/linkedin/connect` });
}
