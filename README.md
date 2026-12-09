# sergiopanea.com

Personal website of Sergio Panea: free Claude resources and AI services for people who don't write code.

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
| Pages | `src/pages/` |
| Tips (one Markdown file each) | `src/pages/resources/tips/` |
| Layout, header, footer | `src/layouts/Base.astro` |
| Theme colors and styles | `src/styles/global.css` |
| Images and favicon | `public/` |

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

## License

Code and design: [MIT](LICENSE). Feel free to reuse them.
