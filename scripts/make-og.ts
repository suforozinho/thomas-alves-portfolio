/**
 * Renders the default social preview image (1200×630) to src/assets/og-default.png.
 * Project pages use their own cover screenshot instead.
 *
 *   npm run og
 *
 * Re-run it whenever the name or the positioning line in src/site.ts changes.
 */
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const siteTs = readFileSync(new URL('src/site.ts', root), 'utf8');
const field = (name: string) => siteTs.match(new RegExp(`${name}:\\s*\\n?\\s*'([^']+)'`))?.[1] ?? '';

const font = (pkg: string, file: string) =>
  readFileSync(
    new URL(`node_modules/@fontsource-variable/${pkg}/files/${file}-latin-wght-normal.woff2`, root),
  ).toString('base64');

const html = `<!doctype html><html><head><style>
@font-face { font-family: Geist; src: url(data:font/woff2;base64,${font('geist', 'geist')}) format('woff2'); font-weight: 100 900; }
@font-face { font-family: GeistMono; src: url(data:font/woff2;base64,${font('geist-mono', 'geist-mono')}) format('woff2'); font-weight: 100 900; }
html, body { margin: 0; width: 1200px; height: 630px; }
body { box-sizing: border-box; padding: 80px 88px; background: #faf8f5; color: #1d1b18; font-family: Geist;
  display: flex; flex-direction: column; justify-content: space-between; border-top: 14px solid #a8441f; }
.eyebrow { font-family: GeistMono; font-size: 26px; color: #5f5a52; }
h1 { margin: 18px 0 0; font-size: 84px; letter-spacing: -0.03em; line-height: 1; font-weight: 650; }
p { margin: 0; max-width: 960px; font-size: 34px; line-height: 1.35; color: #3b3832; }
</style></head><body>
<div><div class="eyebrow">${field('role')} · ${field('location')} · ${field('timeZone')}</div><h1>${field('name')}</h1></div>
<p>React and TypeScript products with full-stack range, for remote teams in Europe.</p>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
const out = fileURLToPath(new URL('src/assets/og-default.png', root));
await page.screenshot({ path: out });
await browser.close();
console.log(`Wrote ${out}`);
