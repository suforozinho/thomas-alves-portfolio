/**
 * Checks every link in the built site (run `npm run build` first).
 *
 * - Internal links must point to a file in dist/.
 * - External links must answer with a 2xx or 3xx. Dead demos are the most common portfolio failure.
 *
 *   npm run links
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist');

// LinkedIn answers automated requests with HTTP 999, whether the page exists or not.
const skipHosts = new Set(['www.linkedin.com', 'linkedin.com']);

const htmlFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
  );

const internalTarget = (path: string) => {
  const clean = decodeURIComponent(path.split(/[?#]/)[0] ?? '/');
  if (clean === '/' || clean === '') return join(dist, 'index.html');
  const candidates = [join(dist, clean), join(dist, `${clean}.html`), join(dist, clean, 'index.html')];
  return candidates.find((c) => existsSync(c));
};

const external = new Map<string, Set<string>>();
const problems: string[] = [];

for (const file of htmlFiles(dist)) {
  const page = relative(dist, file);
  const html = readFileSync(file, 'utf8');
  for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
    if (!href || href.startsWith('#') || href.startsWith('mailto:')) continue;
    if (/^https?:\/\//.test(href)) {
      const url = new URL(href);
      if (url.hostname === 'localhost' || skipHosts.has(url.hostname)) continue;
      if (!external.has(href)) external.set(href, new Set());
      external.get(href)!.add(page);
    } else if (href.startsWith('/') && !internalTarget(href)) {
      problems.push(`${page}: broken internal link ${href}`);
    }
  }
}

const check = async (url: string) => {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        signal: AbortSignal.timeout(30_000),
        headers: { 'User-Agent': 'portfolio-link-check' },
      });
      if (res.ok) return null;
      if (attempt === 2) return `HTTP ${res.status}`;
    } catch (error) {
      if (attempt === 2) return error instanceof Error ? error.message : String(error);
    }
  }
  return null;
};

const results = await Promise.all([...external.keys()].map(async (url) => ({ url, error: await check(url) })));

for (const { url, error } of results) {
  if (error) problems.push(`${url}: ${error} (on ${[...external.get(url)!].join(', ')})`);
}

console.log(`Checked ${external.size} external links and every internal link in ${relative(process.cwd(), dist)}/.`);
if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exit(1);
}
console.log('All links work.');
