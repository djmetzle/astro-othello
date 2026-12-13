// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
  site: 'https://othello.djmetzle.io',
  integrations: [vue()],
  // Keep license comments (/*! ... */ and @license) in the minified output. Vite 7 (with Astro 6) drops them by
  // default, which removed Vue's MIT headers from the built JS; Vite 6 kept them.
  vite: { esbuild: { legalComments: 'inline' } }
});