// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Trailing-slash policy locked by ADR-001 (#10): canonical URLs end in `/`
// and map to Cloudflare Pages directory output (`dist/<route>/index.html`).
export default defineConfig({
  site: 'https://asaleh.dev',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      // Replaceable scaffold defaults until ADR-002 (#8) locks the token themes.
      themes: {
        light: 'github-light-high-contrast',
        dark: 'github-dark-high-contrast',
      },
      // Let our CSS own colours so ADR-002 tokens can map the dual themes.
      defaultColor: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
