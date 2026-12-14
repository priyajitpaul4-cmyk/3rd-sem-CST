# 3rdSem Nexus

**Your Complete Semester Learning Companion** for West Bengal Polytechnic Diploma Semester III — Computer Science & Technology. Short brand: **3SN**.

[![🚀 Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Open_Website-183B66?style=for-the-badge)](https://priyajitpaul4-cmyk.github.io/3rd-sem-CST/)

**Live Website:** [https://priyajitpaul4-cmyk.github.io/3rd-sem-CST/](https://priyajitpaul4-cmyk.github.io/3rd-sem-CST/)

<p align="center"><img src="docs/project-banner.svg" alt="3rdSem Nexus — Your Complete Semester Learning Companion" width="100%"></p>

[Logo exploration](docs/3sn-logo-directions.svg) · [QA report](docs/QA_REPORT.md) · [Genuine screenshot checklist](docs/screenshots/README.md)

## What it includes

- **Five syllabus datasets** — CST201 C, CST203 Python, CST205 Data Structures, CST207 System Organization, CST209 Algorithms; units, notes, worked examples, code, tables, exam focus, and Q&A.
- **Previous-year papers** — existing transcribed archive with subject/year filters; quiz banks and feedback remain available.
- **Study progress** — saved topics, completion, search, recent activity, theme preference, and practice scores in the existing browser storage.
- **3rdSem AI** — a floating, responsive study assistant using local syllabus retrieval by default. It is not a hosted generative AI service. Existing optional user-supplied provider settings remain; browser-stored keys are not secure secrets.
- **Syllabus video guide** — subject → unit → topic browsing, search, saved searches, and recent history. Links deliberately open labeled YouTube topic searches: individual video IDs, creators, lengths, and thumbnails have not been verified, so none are presented as recommendations.
- **Print / Save as PDF** — contextual print layouts for topic notes, unit notes and Q&A, paper content, and practice reviews. The browser creates selectable-text PDFs from the actual rendered content; no missing answers or scanned-paper transcriptions are invented.
- **Installable web app** — a home-screen install action where supported, with browser-menu guidance otherwise; relative-path manifest and offline service-worker shell.
- **Responsive shell** — desktop sidebar, compact mobile navigation, safe-area-aware chat drawer, keyboard focus indicators, dark theme and reduced-motion support.

## Brand files

Four separate, reference-inspired vector directions are shown in the [comparison sheet](docs/3sn-logo-directions.svg). **Nexus Network** is selected: a minimal cyan graduation cap, connected-learning nodes, and a navy circular ground. `assets/3sn-icon.svg` is the responsive source; PNG PWA, maskable, and Apple touch icons accompany it.

## Run and test

Requires Node.js and npm. The application itself is static HTML, CSS and vanilla JavaScript; `build` validates deployment files and is not a bundler.

```sh
npm ci
npm run check
python3 -m http.server 8080
```

Open <http://localhost:8080/>. A local HTTP server supports service-worker testing; GitHub Pages runs at the repository path shown above.

## Data, persistence and honest limits

Course and paper source files under `data/` are retained. Existing `pcst_*` localStorage keys, the `polycst-root-` service-worker cache namespace, and the exact older cache cleanup behavior remain compatible; the worker cache version advances within that namespace and does not clear study data.

The assistant can only retrieve from its bundled syllabus/Q&A knowledge base unless a learner configures an external provider with their own key. Provider requests go directly from the browser; there is no server-side proxy, hosted AI backend, or included credential. Video links are search queries rather than individually verified videos. PDF export uses the browser's print dialog, where **Save as PDF** is selected; printer output and page breaking depend on browser settings.

## Quality and screenshots

The static payload, route/content flows and worker cache behavior are covered by repository tests. This environment has no browser engine or screenshot automation, so no application screenshots or mobile/device measurements are claimed. Follow the genuine capture checklist before adding any product screenshots.

## Project layout

```text
assets/                 3SN SVG concepts and PWA/app icons
css/                    Existing styles plus 3SN responsive/print extensions
data/                   Existing syllabus, five subjects, PYQs and quizzes
docs/                   Brand sheet, banner, audit, QA and screenshot checklist
js/app.js               SPA routes, rendering, print/install/video interactions
js/assistant.js         Local retrieval and optional user-configured provider
test/                   Static payload, SPA and worker tests
index.html               Static application shell
manifest.json, sw.js     PWA metadata and offline worker
```

## Contributing

Preserve all academic data and existing `pcst_*` persistence identifiers. Link corrections to verifiable curriculum sources. Run `npm run check` and describe any browser/device QA that could not be performed. Never submit credentials, fabricated screenshots, or unverified videos as verified recommendations.
