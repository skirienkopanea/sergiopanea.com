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

## License

Code and design: [MIT](LICENSE). Feel free to reuse them.
