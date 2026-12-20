// /linkedin/confirm/<id> — the only place a post gets published.
// GET shows the exact text and a Post button; POST (the button) publishes once.
// Private: Cloudflare Access + owner check.
import { escapeLittleText } from '../../../lib/linkedin-format.js';
import {
  checkOwner, forbidden, isSameOrigin, page, escapeHtml, getPost, putPost, loadAccessToken, tokenInfo, postUrl,
  LINKEDIN_VERSION,
} from '../../../lib/linkedin-server.js';
import { openTipPr } from '../../../lib/site-tip.js';

function notFound() {
  return page('Not found', '<h1>Not found</h1><p>This post expired or never existed. Run /post again in your AI workspace.</p>', 404);
}

function siteLine(post) {
  const site = post.site;
  if (!site) return '';
  if (site.status === 'pr_opened') {
    return `<p>Tip page: <a href="${escapeHtml(site.prUrl)}">pull request opened</a>. It goes live on the site once the build passes.</p>`;
  }
  return `<p class="error">Tip page not published: ${escapeHtml(site.error || site.status)}. Ask your assistant to add it.</p>`;
}

function done(post) {
  return page('Posted', `<h1>Posted</h1><p><a href="${escapeHtml(post.postUrl)}">Open the post on LinkedIn</a></p>${siteLine(post)}<p class="muted">Tell your assistant "done" so it updates the calendar.</p>`);
}

export async function onRequestGet({ request, env, params }) {
  if (!(await checkOwner(request, env))) return forbidden();
  const post = await getPost(env, params.id);
  if (!post) return notFound();
  if (post.status === 'posted') return done(post);
  if (post.status === 'publishing') return page('Publishing', '<h1>Publishing…</h1><p>Refresh in a few seconds.</p>');

  const token = await tokenInfo(env);
  const chars = [...post.text].length;
  const tokenLine = token.connected
    ? `<p class="muted">Posting as ${escapeHtml(token.name || 'you')}. Token valid ${token.daysLeft} more days.</p>`
    : `<p class="error">LinkedIn is not connected. <a href="/linkedin/connect">Reconnect</a>, then come back to this page.</p>`;
  const failed = post.status === 'failed' ? `<p class="error">Last try failed: ${escapeHtml(post.error)}</p>` : '';

  return page(`Post ${post.label || ''}`, `
    <h1>Post ${escapeHtml(post.label || 'this')} to LinkedIn?</h1>
    ${tokenLine}${failed}
    <pre>${escapeHtml(post.text)}</pre>
    <p class="muted">${chars} characters.</p>
    ${post.sitePage ? `<p class="muted">Also publishes the tip page /resources/tips/${escapeHtml(post.sitePage.slug)} on sergiopanea.com.</p>` : ''}
    <form method="post"><button type="submit"${token.connected ? '' : ' disabled'}>Post now</button></form>`);
}

export async function onRequestPost({ request, env, params }) {
  if (!(await checkOwner(request, env))) return forbidden();
  if (!isSameOrigin(request)) return forbidden();

  const post = await getPost(env, params.id);
  if (!post) return notFound();
  if (post.status === 'posted') return done(post);
  if (post.status === 'publishing') return page('Publishing', '<h1>Publishing…</h1><p>Refresh in a few seconds.</p>');
  if (await env.LINKEDIN_KV.get(`posted:${post.hash}`)) {
    return page('Already posted', '<h1>Already posted</h1><p>This exact text is already on LinkedIn.</p>', 409);
  }

  const auth = await loadAccessToken(env);
  if (!auth) return page('Not connected', '<h1>Not connected</h1><p><a href="/linkedin/connect">Reconnect LinkedIn</a>, then come back to this page.</p>', 412);

  await putPost(env, { ...post, status: 'publishing' });

  const res = await fetch('https://api.linkedin.com/rest/posts', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${auth.accessToken}`,
      'content-type': 'application/json',
      'linkedin-version': LINKEDIN_VERSION,
      'x-restli-protocol-version': '2.0.0',
    },
    body: JSON.stringify({
      author: `urn:li:person:${auth.personSub}`,
      commentary: escapeLittleText(post.text),
      visibility: 'PUBLIC',
      distribution: { feedDistribution: 'MAIN_FEED', targetEntities: [], thirdPartyDistributionChannels: [] },
      lifecycleState: 'PUBLISHED',
      isReshareDisabledByAuthor: false,
    }),
  });

  if (res.status !== 201) {
    const detail = (await res.text()).slice(0, 300);
    const failed = { ...post, status: 'failed', error: `LinkedIn answered ${res.status}: ${detail}` };
    await putPost(env, failed);
    return page('Not posted', `<h1>Not posted</h1><p class="error">${escapeHtml(failed.error)}</p><p><a href="/linkedin/confirm/${post.id}">Back</a></p>`, 502);
  }

  const urn = res.headers.get('x-restli-id') || '';
  const posted = { ...post, status: 'posted', urn, postUrl: postUrl(urn), postedAt: new Date().toISOString() };
  await putPost(env, posted);
  await env.LINKEDIN_KV.put(`posted:${post.hash}`, JSON.stringify({ id: post.id, postUrl: posted.postUrl, postedAt: posted.postedAt }), { expirationTtl: 365 * 86400 });

  // The same tap is Sergio's OK to publish the tip page (decided 9 Dec 2026). A failure here
  // never undoes the LinkedIn post; it is shown on the page and in /linkedin/status.
  const site = await openTipPr(env, posted);
  if (site) {
    posted.site = site;
    await putPost(env, posted);
  }
  return done(posted);
}
