import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://biu6iu.github.io',
  base: '/biu-biu/',
  markdown: { shikiConfig: { theme: 'github-light' } },
});
