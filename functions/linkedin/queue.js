// POST /linkedin/queue — called by the /post skill with the queue key.
// Body: { "draft": "<draft text>", "label": "Tip #8", "date": "2026-12-10", "dryRun": false,
//         "sitePage": { "slug": "...", "markdown": "<tip page .md>" } (optional, tips only) }
// Converts the draft to LinkedIn text and stores it as a pending post. It never publishes:
// only Sergio's tap on the confirm page does.
import { draftToPost, charCount } from '../../lib/linkedin-format.js';
import { checkSitePage } from '../../lib/site-tip.js';
import { checkQueueKey, json, tokenInfo, randomId, sha256, putPost, SITE } from '../../lib/linkedin-server.js';

const MAX_CHARS = 3000;

export async function onRequestPost({ request, env }) {
  if (!checkQueueKey(request, env)) return json({ error: 'unauthorized' }, 401);

  const body = await request.json().catch(() => null);
  if (!body || typeof body.draft !== 'string' || !body.draft.trim()) return json({ error: 'draft is required' }, 400);

  let sitePage;
  try {
    sitePage = checkSitePage(body.sitePage);
  } catch (e) {
    return json({ error: e.message }, 400);
  }

  const text = draftToPost(body.draft);
  const chars = charCount(text);
  const token = await tokenInfo(env);
  const hash = await sha256(text);
  const alreadyPosted = await env.LINKEDIN_KV.get(`posted:${hash}`);

  const result = {
    text,
    chars,
    tooLong: chars > MAX_CHARS,
    token: { connected: token.connected, daysLeft: token.daysLeft, expiresAt: token.expiresAt || null },
    reconnectUrl: `${SITE}/linkedin/connect`,
    alreadyPosted: alreadyPosted ? JSON.parse(alreadyPosted) : null,
    sitePage: sitePage ? { slug: sitePage.slug, willPublish: Boolean(env.GITHUB_TOKEN) } : null,
  };
  if (body.dryRun) return json({ ...result, dryRun: true });

  if (result.alreadyPosted) return json({ ...result, error: 'this exact text was already posted' }, 409);
  if (result.tooLong) return json({ ...result, error: `post is ${chars} characters; the limit is ${MAX_CHARS}` }, 422);
  if (!token.connected) return json({ ...result, error: 'LinkedIn is not connected or the token expired' }, 412);

  const id = randomId();
  await putPost(env, {
    id,
    status: 'pending',
    text,
    hash,
    label: String(body.label || '').slice(0, 100),
    date: String(body.date || '').slice(0, 10),
    sitePage,
    createdAt: new Date().toISOString(),
  });
  return json({ ...result, id, status: 'pending', confirmUrl: `${SITE}/linkedin/confirm/${id}` }, 201);
}
