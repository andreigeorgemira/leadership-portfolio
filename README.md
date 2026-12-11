# Leadership portfolio — Paula Bravo

Static Astro site for the *Leadership and Team Management* portfolio
("Developing my self-knowledge as a leader"). One page, nine chapters that
follow the course guide, plus an evidence appendix with the scanned
questionnaires. No database, no backend.

## Commands

| Command                 | What it does                                              |
| ----------------------- | --------------------------------------------------------- |
| `npm install`           | Install dependencies                                      |
| `npm run dev`           | Dev server at `http://localhost:4321`                     |
| `npm run build`         | Build the static site into `dist/`                        |
| `npm run preview`       | Serve `dist/` locally                                     |
| `npm run check`         | Type-check `.astro` and `.ts` files                       |
| `npm test`              | Unit tests (questionnaire scoring, chapter data)          |
| `npm run test:coverage` | Unit tests with coverage (80% threshold)                  |
| `npm run test:e2e`      | Playwright E2E + axe accessibility checks (desktop + mobile) |

First E2E run: `npx playwright install chromium`.

## Where things live

```text
src/
├── data/            # all content that is data: chapters, questionnaire answers, strengths, evidence images
├── lib/scoring.ts   # CLQ scoring, averages, scale positions (unit-tested)
├── components/
│   ├── charts/      # Dumbbell, BarList, ManagerialGrid (plain HTML/SVG, no chart library)
│   ├── sections/    # one component per chapter; long chapters split into sub-folders
│   ├── layout/      # header with chapter menu, footer
│   └── ui/          # Chapter wrapper, QA block, PullQuote
├── scripts/site.ts  # progressive enhancement: scroll reveals, current chapter, progress bar, dialogs
├── styles/global.css# design tokens and shared styles
└── assets/evidence/ # questionnaire scans (optimised to WebP at build time)
```

Reflection text lives in the section components; questionnaire numbers live in
`src/data/questionnaires.ts`. The unit tests check that the transcribed CLQ
answers add up to the totals written on the original sheets, so a typo in the
data fails the build's tests.

## Deploy

Both hosts detect Astro automatically; no adapter is needed for a static site.

- **Vercel**: import the repository (or run `npx vercel` in this folder).
  Framework preset *Astro*, build command `npm run build`, output `dist`.
  Security headers come from `vercel.json`.
- **Netlify**: import the repository (or drag the `dist/` folder into Netlify Drop).
  Build command `npm run build`, publish directory `dist`.
  Security headers come from `public/_headers`, which is copied into `dist/`.

The Content-Security-Policy only allows same-origin scripts, fonts and images;
fonts are self-hosted through Fontsource, so nothing is loaded from third parties.
