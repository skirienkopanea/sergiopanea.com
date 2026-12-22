# CLAUDE.md

Instructions for Claude (and any other agent) working on this repo.

## The project

sergiopanea.com: Sergio Panea's personal site. Goal: a landing page for his Claude resources and AI services that grows an audience. Audience: non-technical people, solo entrepreneurs, marketers, organizations.

## Rules

- **This repo is public.** Never commit secrets, API keys, `.env` files, paid resources or private client data. Secrets go in Cloudflare environment variables.
- **The site is non-commercial.** Everything is free: no paid services, ads, sponsorships or affiliate links. If Sergio ever starts charging, the legal notice (`src/pages/legal-notice.md`) must get his NIF and address on the same day (Spanish LSSI). Flag it.
- Only Panea Scheffer may be named as a client example.
- No analytics, trackers, third-party fonts or cookies without updating `/privacy` and `/cookies` first and asking Sergio.
- Theme · Alicante (22 Dec 2026, replaced the dark Terminal theme): sea blue, sand, Explanada red and yellow, self-hosted Gabarito. Colors live in `src/styles/global.css`; reuse the CSS variables.
- Every wave edge is `src/components/Wave.astro`: one shape, height and alignment, so crests sit above crests all the way down the page. Don't draw other waves.
- The castle footer (`public/art/castle.svg`) is minimalist: flat shapes, sandstone castle, rugged rock, light-coloured houses, no sun.
- Spanish is the default language, English is the switch. Spanish pages have Spanish URLs (`/recursos`), English pages keep theirs (`/resources`, home is `/en`). Every page exists in both: list the pair in `src/i18n.ts`. Pages built from data share one view in `src/views/`.
- Beach soccer photo: only `public/sergio-beach-soccer.webp` (cropped from the original, no bystanders' faces). No caption.
- Copy is plain and practical, in both languages. Short sentences. No hype. Spanish uses "tú".
- Keep it static: no server code unless Sergio asks.
- Every page must work on a phone.
- Run `npm run build` before committing; it must pass.
- Commits end with a `Co-Authored-By: Claude` trailer.

## Adding a tip

Create `src/pages/resources/tips/<slug>.md` with frontmatter `layout`, `title`, `tip` (number), `date`, `prompt`, `kicker`, `summary`, `description`. Copy an existing tip as a template (`prompt` is left over from the old theme and isn't shown). It appears on `/resources/tips` automatically, and on `/recursos/consejos` marked "en inglés" until it has a Spanish page.

Spanish version: create `src/pages/recursos/consejos/<slug-en-español>.md` and add the pair to `src/i18n.ts`.

## Later (not yet)

/webinars/<slug>, /events, booking tool, AI Accelerator program.
