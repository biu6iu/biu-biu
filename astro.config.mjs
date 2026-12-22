import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://biu6iu.dev',
  base: '/',
  markdown: { shikiConfig: { theme: 'github-light' } },
});
