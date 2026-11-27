# Content inventory (Stage 0)

Gathered 27 Nov 2026 from the local repos in `../`, their READMEs, the public GitHub API and the live demos.
Raw material for the case studies, not final copy. Rewrite in your own voice.

> **Status, 27 Nov 2026:** the four projects stay as they are. No videos or GIFs, and no new measurements, for now.
> The case studies in `src/content/projects/` are drafted from the READMEs and use only numbers that were measured.
> Live Translator now has a screenshot, taken from its scripted demo mode (`?engine=fake`). Its latency stays unquoted.
>
> **Done (27 Nov):** site email is thomasdota@gmail.com. The CV ("Thomas Alves Resume.pdf", 27 Nov) is at
> `public/thomas-alves-cv.pdf`, and About now matches it: 20+ clients, Aracruz from Jul 2025, Vue.js at AzureBrasil,
> and the UK volunteer service.
>
> **Still needed from you:** a domain, and a read-through of every page in your own voice. The CV lists
> talvesdev@outlook.com and links "Portfolio" to the old site (suforozinho.github.io/portfolio-prod), so update both in
> the Google Doc and re-export. LinkedIn still says Aracruz started in Jun 2025.

## The four projects

|                        | Europe in Numbers                                                                 | Live Translator                                                                      | Income Tracker                                                           | Kanban                                                                     |
| ---------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| Repo                   | [eurostat-viewer](https://github.com/suforozinho/eurostat-viewer)                 | [live-translation](https://github.com/suforozinho/live-translation)                  | [income-tracker](https://github.com/suforozinho/income-tracker)          | [kanban](https://github.com/suforozinho/kanban)                            |
| Live                   | [eurostat-viewer.vercel.app](https://eurostat-viewer.vercel.app)                  | [live-translation-ten-self.vercel.app](https://live-translation-ten-self.vercel.app) | [income-tracker-demo.vercel.app](https://income-tracker-demo.vercel.app) | [kanban-opal-three-93.vercel.app](https://kanban-opal-three-93.vercel.app) |
| Demo responds (27 Nov) | 200                                                                               | 200                                                                                  | 200                                                                      | 200                                                                        |
| No-signup path         | Public                                                                            | "Demo script" mode for non-Chrome                                                    | "Try the demo" guest sandbox                                             | "Try the demo" guest board                                                 |
| Stack                  | Next.js 16, TS, TanStack Query, hand-built SVG + d3-scale, d3-geo, next-intl, Zod | Next.js 16, TS, Web Speech API, Chrome Translator API, no server                     | Next.js 16, Postgres + Prisma 7, Auth.js, RHF + Zod, react-pdf, Recharts | Next.js 16, Postgres + Prisma 7, Auth.js, dnd-kit, TanStack Query, Zod     |
| Screenshots in repo    | `docs/screenshot.png`, `screenshot-map-pt.png`                                    | **None**                                                                             | `dashboard*.png` (light, dark, mobile), `record-payment.png`             | `board-light/dark/mobile.png`, `card-dialog.png`, `landing.png`            |
| Diagram in README      | Request pipeline (ASCII)                                                          | Speech → segments → translator (ASCII)                                               | **None** (plan wants a data model)                                       | Architecture (ASCII)                                                       |

### Numbers measured today

Unit and component tests, run with `npx vitest run` (the unit project only for the two Postgres apps). All passed.

| Project           | Unit/component tests                 | Integration tests* | E2E tests* |
| ----------------- | ------------------------------------ | ------------------ | ---------- |
| Europe in Numbers | **195** (README says 193; update it) | none               | 7          |
| Live Translator   | **63**                               | none               | 2          |
| Income Tracker    | **66**                               | 34                 | 5          |
| Kanban            | **46**                               | 17                 | 6          |

\* Counted from `it(`/`test(` declarations, not run here (they need Postgres or a browser). Run them before quoting them.

### Numbers already in the READMEs

- **Europe in Numbers:** Lighthouse desktop 100/100/100/100, mobile 90–92 performance, 100 for the rest (24 Nov, 3 runs). Recharts → hand-built SVG took mobile performance from 78–82 to 90–92 (~450 ms less blocking). Cold Eurostat responses take ~45 s vs 1–3 s warm.
- **Kanban:** 8 concurrent moves into one column all get unique keys (integration test).
- **Live Translator:** latency table is still `TODO`.
- **Income Tracker:** no performance numbers. The story is correctness (integer money, gap-free numbering, ownership tests).

## Missing before the case studies can be written

1. **Live Translator latency**: measure in desktop Chrome, fill the README table. This is the plan's headline number for it.
2. **Live Translator screenshot or video**: there's no image in the repo at all, and it's the one demo most visitors can't run (Chrome desktop only).
3. **Kanban and Income Tracker Lighthouse scores**: not measured yet.
4. **Income Tracker data-model diagram**: the plan calls for one; `prisma/schema.prisma` is the source.
5. **Demo videos/GIFs**: none of the four repos has one.
6. **LinkedIn work history**: LinkedIn blocks automated reads (HTTP 999). Needed for the About page (AzureBrasil.cloud, PowerAta, PowerMonitor, client count, earlier jobs).
7. **The English CV PDF**: not in this folder yet.

## Work history (from LinkedIn screenshots, 27 Nov 2026)

Headline: "Front-End / Full-Stack Developer | React · TypeScript · Node.js · .NET | Remote, Brazil (UTC-3)".
Open to work (recruiters only): United Kingdom + 4 more, on-site, hybrid and remote.

| Role                                     | Company                                 | Dates               | Where                   | Notes                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------------------------------------- | --------------------------------------- | ------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Front-end Developer (temporary/contract) | AzureBrasil.cloud                       | Nov 2025 – now      | Serra, ES · remote      | PowerMonitor: capacity scheduling (pause/resume) and autoscaling for Power BI and Microsoft Fabric; Teams, Slack, Telegram and WhatsApp notifications with per-channel settings; user profiles with role-based permissions. PowerAta: full responsive front end of an AI assistant for Teams meeting transcripts. "Helped grow the customer base from almost none to a decent amount of clients" (**no number yet**) |
| Developer                                | Prefeitura de Aracruz (city government) | Jun 2025 – Nov 2025 | Aracruz · on-site       | Trello-style project platform in PHP/Laravel (tasks, assignees, dependencies, in-task chat, attachments). Fixed message-routing bugs in the WhatsApp support app (React, Node.js), groundwork for an AI chatbot                                                                                                                                                                                                      |
| Front-end developer                      | Mundiware Systems                       | Nov 2021 – Apr 2022 | Rio de Janeiro · remote | Front ends for news portals: tribunaonline.com.br, folhadelondrina.com.br, enfoco.com.br, atarde.com.br. Mentored juniors                                                                                                                                                                                                                                                                                            |
| Web developer                            | Claims.io                               | Feb 2018 – Dec 2019 | Australia · remote      | Insurance claims app. Angular 1.x maintenance, then migration to Vue and later React                                                                                                                                                                                                                                                                                                                                 |

Also on the profile: technical high school, EEEFM Narceu de Paiva Filho (2018–2020), and full-time volunteer missionary in the UK (Jan 2023 – Dec 2024).
That explains the 2022–2025 gap and your English. **Whether it goes on the site is your call**; the draft About page leaves it out.

Experience adds up to about 4 years (23 + 6 + 6 + 13 months), which matches "nearly 4 years" in your About text.

## Things worth fixing on GitHub (they'll be read before or instead of the site)

- Profile has no bio, no website, and `hireable` is unset. The location reads "Brasil - Espírito Santo - Ibiraçu"; an English recruiter-facing version would be "Ibiraçu, Brazil (UTC−3)".
- Repo descriptions: `live-translation` and `income-tracker` have none; `eurostat-viewer` says "A web app to check europe in numbers" (lowercase "europe", and the app is titled "Europe in Numbers").
- Repo names don't match the project names: `eurostat-viewer` → "Europe in Numbers", `live-translation` → "Live Translator". Renaming is optional (GitHub redirects old URLs), but pick one name per project and use it everywhere.
- Demo URLs are Vercel's random names (`kanban-opal-three-93`, `live-translation-ten-self`). Once you have a domain, subdomains like `kanban.<domain>` read better and survive a Vercel project rename.
- 30+ older public repos from 2017–2022, many with Portuguese descriptions. Not a problem once the four are pinned, but consider archiving the ones you'd rather nobody opens.
- The old site lives in `portfolio` and `portfolio-prod` (build output only, as the plan says).

## Ordering, given what's actually there

The plan's order holds up. Two notes:

- **Income Tracker is the strongest written case study.** It has a real problem statement ("I'm a Brazilian contractor…"), clear decisions and honest limits. For contractor roles it may deserve the home page over Kanban, which it already beats on paper.
- **Live Translator can't lead on the home page without a video.** Most visitors on a phone or Firefox will hit "transcript only". Until there's a video, Europe in Numbers and Income Tracker are safer first cards.
