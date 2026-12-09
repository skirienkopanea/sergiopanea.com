// GET /linkedin/status/<id> — called by the /post skill with the queue key.
import { checkQueueKey, json, getPost, tokenInfo } from '../../../lib/linkedin-server.js';

export async function onRequestGet({ request, env, params }) {
  if (!checkQueueKey(request, env)) return json({ error: 'unauthorized' }, 401);
  const post = await getPost(env, params.id);
  const token = await tokenInfo(env);
  const tokenSummary = { connected: token.connected, daysLeft: token.daysLeft, expiresAt: token.expiresAt || null };
  if (!post) return json({ status: 'not_found', token: tokenSummary }, 404);
  return json({
    id: post.id,
    status: post.status, // pending | publishing | posted | failed
    label: post.label,
    date: post.date,
    postUrl: post.postUrl || null,
    error: post.error || null,
    site: post.site || null, // { status: pr_opened | skipped | failed, prUrl?, error? }
    token: tokenSummary,
  });
}
