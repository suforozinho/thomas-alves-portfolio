# Portfolio

The source of my portfolio site: who I am, four projects written up as case studies, and a one-click way to reach me.
It's a static site with no framework JavaScript, built with Astro.

## Pages

| Page             | Its job                                                               |
| ---------------- | --------------------------------------------------------------------- |
| `/`              | Role, location and time zone, three featured projects, and email      |
| `/projects`      | All four projects                                                     |
| `/projects/<id>` | A case study: problem, approach, challenges, outcome, what I'd change |
| `/about`         | Experience, how I work, stack, education                              |
| `/contact`       | Email first (with a copy button), then LinkedIn, GitHub and the CV    |
| `/404`           | A friendly dead end with links back                                   |

## Decisions

| Area          | Choice                                                                                                             | Why                                                                                                                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework     | Astro 7, static output                                                                                             | A portfolio is content. Astro ships HTML and only the JavaScript you opt into. My other projects already show Next.js and React                                                              |
| Interactivity | Two small inline scripts (theme toggle, copy email), **no React**                                                  | The plan allowed React islands for these, but each is under 40 lines of plain TypeScript. A UI framework would add a runtime for no gain. A project filter isn't worth it with four projects |
| Content       | One MDX file per project in `src/content/projects/`, checked by a Zod schema                                       | A missing link or a summary that's too long fails the build. Adding a project is one file                                                                                                    |
| Styling       | Design tokens as CSS variables, Tailwind 4 utilities on top                                                        | Light and dark themes are a token swap. Every text colour is checked at 4.5:1 or better in both                                                                                              |
| Fonts         | Geist and Geist Mono, self-hosted through Astro's Fonts API, Latin subset only                                     | No third-party request. Only the main font is preloaded, with `font-display: swap`                                                                                                           |
| Images        | Astro `<Image>`: WebP at several widths, fixed dimensions                                                          | No layout shift, small downloads. Screenshots go from 300 kB PNGs to 10–100 kB                                                                                                               |
| Theme         | Follows the system, with a toggle saved in `localStorage`. An inline script in `<head>` sets it before first paint | No flash of the wrong theme. Without JavaScript, the toggle hides and the system setting applies                                                                                             |
| Contact       | Email link and copy button. No form                                                                                | A form needs a back end, spam handling and storing personal data                                                                                                                             |
| Analytics     | None                                                                                                               | Nothing to disclose, no consent banner                                                                                                                                                       |
| Link checks   | My own script, `scripts/check-links.ts`, instead of linkinator                                                     | The site uses clean URLs (`/about` served from `about.html`), which generic checkers don't map. LinkedIn answers every bot with HTTP 999, so it's skipped                                    |

## Adding a project

1. Put a screenshot in `src/assets/projects/` (wider than 1344 px, no real personal data).
2. Copy one of the files in `src/content/projects/` and edit the front matter. The schema in `src/content.config.ts` says what each field is for.
3. Set `order` and `featured`. The home page shows the first three featured projects, in order.
4. Write the case study under the same five headings. An end-to-end test checks them.

## Quality

Measured on 27 Nov 2026 against the local production build:

- **Lighthouse** (mobile settings, 3 runs each): 100 in all four categories on `/` and `/projects/europe-in-numbers`. LCP 0.75 s and 1.6 s, total blocking time 0 ms, layout shift 0.
- **Playwright**, 90 tests on a desktop and a phone profile: every page has one `h1`, a description and a social image. Axe reports no violations in light or dark mode. Pages fit 360 px. The skip link, theme toggle, copy button, case-study template and 404 all work.
- **Links**: every internal link resolves, and every demo and repo link answers.

CI runs all three on every push, plus the link check every Monday. The Lighthouse budget is 95 in every category, with LCP ≤ 2.5 s, TBT ≤ 200 ms and CLS ≤ 0.1.

## Running it

```bash
npm install
npm run dev          # http://localhost:4321
```

```bash
npm run build        # static site in dist/
npm run check        # TypeScript and Astro diagnostics
npm run test:e2e     # Playwright + axe (run `npx playwright install chromium` first)
npm run lhci         # Lighthouse CI against dist/
npm run links        # every link in dist/
npm run og           # re-render the default social image after changing src/site.ts
```

## Before launch

- [x] Real email address in `src/site.ts`. Vercel builds fail if it's an `@example.com` placeholder.
- [x] English CV at `public/thomas-alves-cv.pdf`. CV links appear in the header, footer, About and Contact once the file exists.
- [ ] `SITE_URL` set in Vercel to the final domain, for canonical links, the sitemap and social images.
- [ ] The CV's "Portfolio" link and email updated to the new domain and the site's address, then the PDF replaced.
- [ ] Old site redirects or points here.
