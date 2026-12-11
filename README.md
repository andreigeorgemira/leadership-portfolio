# Leadership portfolio — Paula Bravo Quirós

Static Astro site for the *Leadership and Team Management* portfolio
("Portfolio: Developing my self-knowledge as a Leader"). One page with the
nine sections of the portfolio PDF in its order, every answer word for word
(with the guide's question where it heads one), charts built from the
questionnaire results, and an annex with the original images. No database, no backend.

## Commands

| Command                 | What it does                                              |
| ----------------------- | --------------------------------------------------------- |
| `npm install`           | Install dependencies                                      |
| `npm run dev`           | Dev server at `http://localhost:4321`                     |
| `npm run build`         | Build the static site into `dist/`                        |
| `npm run preview`       | Serve `dist/` locally                                     |
| `npm run check`         | Type-check `.astro` and `.ts` files                       |
| `npm test`              | Unit tests (questionnaire scoring, content data)          |
| `npm run test:coverage` | Unit tests with coverage (80% threshold)                  |
| `npm run test:e2e`      | Playwright E2E + axe accessibility checks (desktop + mobile) |

First E2E run: `npx playwright install chromium`.

## Where things live

```text
src/
├── data/
│   ├── portfolio.ts     # the PDF's answers, verbatim and in order, as "parts" per chapter
│   ├── chapters.ts      # section numbers and titles
│   ├── questionnaires.ts# numbers transcribed from the questionnaire images
│   ├── evidence.ts      # annex images, in PDF order, with ids the charts link to
│   └── photos.ts        # hotel photos (Unsplash License)
├── lib/             # CLQ and Goleman scoring, annex lookup (unit-tested)
├── components/
│   ├── content/     # renders a chapter's parts: prompts, Q&A, leaders table
│   ├── charts/      # ChartCard frame, Dumbbell, BarList (plain HTML, no chart library)
│   ├── figures/     # which chart goes in which figure slot, with its annex sources
│   ├── evidence/    # links that open an annex image in the lightbox
│   ├── sections/    # hero and annex
│   ├── layout/      # header with chapter menu, footer
│   └── ui/          # Chapter wrapper, QA block, photo postcard
├── scripts/site.ts  # progressive enhancement: scroll reveals, current chapter, progress bar, dialogs
├── styles/global.css# design tokens and shared styles
├── assets/evidence/ # images from the PDF and the Belbin results (optimised to WebP at build time)
└── assets/photos/   # hotel photos
```

To change any text, edit `src/data/portfolio.ts`; the page renders it as is.
Questionnaire numbers live in `src/data/questionnaires.ts`. The unit tests
check that the transcribed CLQ and Goleman answers add up to the totals
written by hand on the original sheets, so a typo in the data fails the tests.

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
