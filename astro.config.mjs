import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sergiopanea.com',
  trailingSlash: 'ignore',
  markdown: {
    // Plain code blocks styled by global.css, so prompts wrap and match the theme.
    syntaxHighlight: false,
  },
});
