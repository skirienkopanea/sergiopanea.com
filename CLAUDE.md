# CLAUDE.md

Instructions for Claude (and any other agent) working on this repo.

## The project

sergiopanea.com: Sergio Panea's personal site. Goal: a landing page for his Claude resources and AI services that grows an audience. Audience: non-technical people, solo entrepreneurs, marketers, organizations.

## Rules

- **This repo is public.** Never commit secrets, API keys, `.env` files, paid resources or private client data. Secrets go in Cloudflare environment variables.
- **The site is non-commercial.** Everything is free: no paid services, ads, sponsorships or affiliate links. If Sergio ever starts charging, the legal notice (`src/pages/legal-notice.md`) must get his NIF and address on the same day (Spanish LSSI). Flag it.
- Only Panea Scheffer may be named as a client example.
- No analytics, trackers, third-party fonts or cookies without updating `/privacy` and `/cookies` first and asking Sergio.
- Theme A · Terminal: dark background, JetBrains Mono, accent `#39FF88`. Colors live in `src/styles/global.css`; reuse the CSS variables.
- Copy is plain, practical English. Short sentences. No hype.
- Keep it static: no server code unless Sergio asks.
- Every page must work on a phone.
- Run `npm run build` before committing; it must pass.
- Commits end with a `Co-Authored-By: Claude` trailer.

## Adding a tip

Create `src/pages/resources/tips/<slug>.md` with frontmatter `layout`, `title`, `tip` (number), `date`, `prompt`, `kicker`, `summary`, `description`. Copy an existing tip as a template. It appears on `/resources/tips` automatically.

## Later (not yet)

Spanish version (based on browser language), /webinars/<slug>, /events, newsletter, booking tool, free courses, AI Accelerator program.
