# sergiopanea.com

Personal website of Sergio Panea: free AI resources and workshops for people who don't write code. In Spanish, with an English version.

Built in public with [Claude](https://claude.ai). Claude co-authors the commits.

## Stack

- [Astro](https://astro.build), static output
- Hosted on Cloudflare Pages, deployed on every push to `main`
- Self-hosted fonts, no analytics, no cookies

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| What | Where |
| --- | --- |
| Pages | `src/pages/` (Spanish: `/recursos`, `/sobre-mi`… · English: `/en`, `/resources`, `/about`…) |
| Pages built from data, in both languages | `src/views/` |
| Which Spanish page matches which English one | `src/i18n.ts` |
| Tips in Spanish | `src/pages/recursos/consejos/` |
| Wave edges | `src/components/Wave.astro` |
| Tips (one Markdown file each) | `src/pages/resources/tips/` |
| Layout, header, footer | `src/layouts/Base.astro` |
| Theme colors and styles | `src/styles/global.css` |
| Images, illustrations and favicon | `public/`, `public/art/` |

## Cloudflare Pages settings

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`

## LinkedIn publishing (/linkedin/*)

The only server code on the site: [Pages Functions](https://developers.cloudflare.com/pages/functions/) in `functions/linkedin/`, with helpers in `lib/`. They let Sergio publish his LinkedIn drafts from the Claude app on his phone.

How it works:

1. The `/post` Claude skill sends a draft to `POST /linkedin/queue` with the queue key. The endpoint converts it to LinkedIn text and stores it as a pending post (24 hours). The key cannot publish.
2. Sergio opens `/linkedin/confirm/<id>`, checks the text and taps **Post now**. Only this publishes, through LinkedIn's Posts API.
3. The skill reads `/linkedin/status/<id>` and updates the content calendar.

`/linkedin/connect`, `/linkedin/callback` and `/linkedin/confirm/*` are protected by Cloudflare Access, and the code also checks the Access token and owner email, so they fail closed. The LinkedIn token (valid 60 days) is stored encrypted in KV. Secrets live only in Cloudflare and Claude environment settings.

Settings the functions need (Cloudflare Pages > Settings):

| Name | Kind | Value |
| --- | --- | --- |
| `LINKEDIN_KV` | KV binding | a KV namespace, e.g. `linkedin` |
| `LINKEDIN_CLIENT_ID` | Variable | from the LinkedIn developer app |
| `LINKEDIN_CLIENT_SECRET` | Secret | from the LinkedIn developer app |
| `TOKEN_ENCRYPTION_KEY` | Secret | `openssl rand -base64 32` |
| `QUEUE_KEY` | Secret | `openssl rand -hex 32`, the same value in Claude's environment |
| `ACCESS_TEAM_DOMAIN` | Variable | e.g. `yourteam.cloudflareaccess.com` |
| `ACCESS_AUD` | Variable | the Access application's audience (AUD) tag |
| `OWNER_EMAIL` | Variable | the one email allowed in |
| `GITHUB_TOKEN` | Secret | optional: fine-grained GitHub token for this repo only, Contents and Pull requests read/write. Lets a tip's Post tap publish its tip page. |

### Tip pages on the Post tap

For a tip, `/post` can send the tip page with the draft (`sitePage: { slug, markdown }`). After LinkedIn accepts the post, the confirm page opens a PR on a `tip/<slug>-…` branch that adds `src/pages/resources/tips/<slug>.md`, with `{{LINKEDIN_URL}}` replaced by the post's link. The **Publish tip** action (`.github/workflows/publish-tip.yml`) merges it only if the PR changes that one tip file and `npm run build` passes; otherwise the PR stays open for Sergio. Sergio decided that his Post tap counts as his OK to merge, for tip pages only.

Test the text conversion: `npm test`.

## Newsletter approval (Boletín en una botella / Newsletter in a bottle)

Each issue is one Markdown file, `src/pages/newsletter/<YYYY-MM-DD>.md` (the Saturday it goes out), which is also its page in the archive at `/newsletter`.

1. Every Friday evening the newsletter drafting agent writes the issue, pushes it on a `claude/newsletter-<YYYY-MM-DD>` branch, opens a PR and emails Sergio a preview with an APPROVE button that opens the PR. The agent has no Buttondown key and can't send anything.
2. **Merging the PR is the approval.** The **Schedule newsletter** action (`.github/workflows/schedule-newsletter.yml`) then schedules the issue in Buttondown for Saturday 09:00 Madrid, or sends it right away if that time has passed. It checks Buttondown first, so a re-run never sends twice. Not merging means nothing is sent.
3. To stop a scheduled issue, open it in Buttondown and unschedule it.

The action needs one repository secret, `BUTTONDOWN_API_KEY` (Buttondown > Settings > API), under GitHub > Settings > Secrets and variables > Actions. To re-run by hand: Actions > Schedule newsletter > Run workflow, with the issue file path. Try it without sending: `node scripts/schedule-newsletter.mjs src/pages/newsletter/<date>.md --dry-run`.

Issue frontmatter:

```yaml
layout: ../../layouts/Prose.astro
title: "The email subject line"
issue: 1
date: 2026-12-12
kicker: "Newsletter in a bottle #1 · 12 December 2026"
summary: One line for the archive card.
description: One line for search engines.
```

Use site links like `/resources/cheat-sheet`; the action makes them absolute for the email.

## License

Code and design: [MIT](LICENSE). Feel free to reuse them.
