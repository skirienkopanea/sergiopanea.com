// Publishing a tip page to the site after a LinkedIn post goes out.
//
// The /post skill may send a tip page with the draft: { slug, markdown }. When Sergio taps
// Post now and LinkedIn accepts the post, the confirm page opens a pull request that adds
// src/pages/resources/tips/<slug>.md. The "Publish tip" GitHub Action builds it and merges it
// only if the build passes and the PR touches nothing but that one tip file.
//
// Environment: GITHUB_TOKEN, a fine-grained token for this repository only, with
// Contents: read and write, Pull requests: read and write. Without it, the site step is skipped.

export const REPO = 'skirienkopanea/sergiopanea.com';
export const TIPS_DIR = 'src/pages/resources/tips';
export const LINK_PLACEHOLDER = '{{LINKEDIN_URL}}';
const MAX_MARKDOWN = 40000;

// Returns a clean { slug, markdown } or throws with a message for the skill.
export function checkSitePage(input) {
  if (input == null) return null;
  if (typeof input !== 'object') throw new Error('sitePage must be an object');
  const slug = String(input.slug || '');
  const markdown = String(input.markdown || '');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 80) throw new Error('sitePage.slug must be lowercase words joined by hyphens');
  if (!markdown.startsWith('---\n')) throw new Error('sitePage.markdown must start with frontmatter');
  if (markdown.length > MAX_MARKDOWN) throw new Error(`sitePage.markdown is over ${MAX_MARKDOWN} characters`);
  if (!/^layout: \.\.\/\.\.\/\.\.\/layouts\/Prose\.astro$/m.test(markdown)) throw new Error('sitePage.markdown needs the tip layout line');
  return { slug, markdown };
}

export function fillLink(markdown, postUrl) {
  return markdown.split(LINK_PLACEHOLDER).join(postUrl || 'https://www.linkedin.com/in/sergiopanea/');
}

function toBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

async function gh(env, method, path, body) {
  const res = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
    method,
    headers: {
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      accept: 'application/vnd.github+json',
      'user-agent': 'sergiopanea.com-linkedin',
      'x-github-api-version': '2022-11-28',
      ...(body ? { 'content-type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`GitHub ${method} ${path} answered ${res.status}: ${String(data.message || '').slice(0, 200)}`);
  return data;
}

// Opens the PR. Returns { status: 'pr_opened', prUrl } or { status: 'skipped' | 'failed', error }.
export async function openTipPr(env, post) {
  if (!post.sitePage) return null;
  if (!env.GITHUB_TOKEN) return { status: 'skipped', error: 'GITHUB_TOKEN is not set' };
  const { slug } = post.sitePage;
  const path = `${TIPS_DIR}/${slug}.md`;
  const branch = `tip/${slug}-${post.id.slice(0, 8)}`;
  try {
    const main = await gh(env, 'GET', '/git/ref/heads/main');
    await gh(env, 'POST', '/git/refs', { ref: `refs/heads/${branch}`, sha: main.object.sha });
    await gh(env, 'PUT', `/contents/${path}`, {
      message: `Add ${post.label || 'tip'} page from the LinkedIn post\n\nPublished with Sergio's Post tap on /linkedin/confirm.\n\nCo-Authored-By: Claude <noreply@anthropic.com>`,
      content: toBase64(fillLink(post.sitePage.markdown, post.postUrl)),
      branch,
    });
    const pr = await gh(env, 'POST', '/pulls', {
      title: `Add ${post.label || 'tip'}: ${slug}`,
      head: branch,
      base: 'main',
      body: `Tip page for the LinkedIn post ${post.postUrl || ''}.\n\nOpened by the confirm page after Sergio tapped Post now. The Publish tip action merges it once the build passes.`,
    });
    return { status: 'pr_opened', prUrl: pr.html_url, branch };
  } catch (e) {
    return { status: 'failed', error: String(e.message || e).slice(0, 300) };
  }
}
