// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
  site: 'https://othello.djmetzle.com',
  integrations: [vue()],
  // Keep license comments (/*! ... */ and @license) in the minified output: Vite 8 (with Astro 7) minifies JS
  // with Rolldown and keeps legal comments only when it doesn't minify, which removed Vue's MIT headers.
  // (Vite 7's setting was esbuild's legalComments; Vite 8 no longer minifies JS with esbuild.)
  vite: { build: { rolldownOptions: { output: { comments: { legal: true } } } } }
});