import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: process.env.JOURNAL_SITE || undefined,
  base: process.env.JOURNAL_BASE || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
