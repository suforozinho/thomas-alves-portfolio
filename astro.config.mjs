// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The public URL is needed for the sitemap, canonical links and social images.
// Set SITE_URL once the domain is live. Until then, Vercel's production URL is used.
const site =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:4321');

/** @param {string} pkg @param {string} name */
const fontFiles = (pkg, name) => `./node_modules/@fontsource-variable/${pkg}/files/${name}-latin-wght-normal.woff2`;

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
  // Code blocks on this site are short diagrams and snippets. Plain text keeps them readable in both themes.
  markdown: { syntaxHighlight: false },
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Geist',
      cssVariable: '--font-geist',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [{ src: [fontFiles('geist', 'geist')], weight: '100 900', style: 'normal', display: 'swap' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Geist Mono',
      cssVariable: '--font-geist-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          { src: [fontFiles('geist-mono', 'geist-mono')], weight: '100 900', style: 'normal', display: 'swap' },
        ],
      },
    },
  ],
});
