# PolyCST — CST Learning Hub

A mobile-first, offline-friendly learning platform for West Bengal Polytechnic third-semester Computer Science & Technology students. The current project is a lightweight static web app built with HTML, CSS and vanilla JavaScript.

[![🚀 Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Open_Website-183B66?style=for-the-badge)](https://priyajitpaul4-cmyk.github.io/3rd-sem-CST/)

**Live Website:** [https://priyajitpaul4-cmyk.github.io/3rd-sem-CST/](https://priyajitpaul4-cmyk.github.io/3rd-sem-CST/)

<p align="center"><img src="docs/project-banner.svg" alt="PolyCST Learning Hub — a study companion for West Bengal Polytechnic CST Semester III" width="100%"></p>

[Project audit](docs/PROJECT_AUDIT.md) · [QA report](docs/QA_REPORT.md) · [Screenshot capture checklist](docs/screenshots/README.md)

> **Repository architecture:** this revision contains the PolyCST static application at the repository root. It does not contain a Vite Learning Hub, a `/polycst/` sub-application, or a documented two-app migration plan. The app is kept at the GitHub Pages repository path; no second application has been invented or overwritten.

## Features

| Area | What is included |
|---|---|
| Learning | Five subject datasets, units, topic explanations, examples, exam notes, tables, code blocks and course metadata |
| Practice | Subject-based MCQ quizzes, instant correctness feedback, explanations, scores and review |
| Past papers | Subject/year filters and transcribed question-paper archive; current source dataset contains 28 paper entries across sessions |
| Study tools | Full-text topic/question search, persistent saved topics, topic/unit progress and recent study activity |
| Assistant | Built-in offline syllabus retrieval, subject context, suggested prompts, loading feedback, copy and clear controls |
| Responsive UI | Navy/white design system, desktop sidebar, touch-sized mobile bottom navigation, dark theme and reduced-motion support |
| PWA foundation | Relative-path manifest and versioned service worker with app-owned caches and offline navigation fallback |

## Subjects

| Code | Subject |
|---|---|
| CST201 | Computer Programming in C |
| CST203 | Scripting Languages (Python) |
| CST205 | Data Structures |
| CST207 | Computer System Organization |
| CST209 | Algorithms |

The academic data is maintained in the `data/` directory. The syllabus source identifies the WBSCTE Revised 2022 curriculum. The question-paper archive notes its transcription source, but source PDFs are not included in this repository and paper wording/answers have not been independently re-verified as part of this UI and reliability update. Consult official board material where accuracy is critical.

## Screenshots

No browser engine or screenshot capture utility is available in the implementation environment, so no screenshots are claimed or included. The dashboard and route-specific screenshot checklist is in [`docs/screenshots/README.md`](docs/screenshots/README.md). Capture genuine images from a browser before adding them to this gallery; do not use mockups or generated substitutes.

## Technology

- HTML5, CSS and vanilla JavaScript (hash-based client-side router)
- Academic datasets as classic JavaScript files
- Web App Manifest and Service Worker APIs
- Node.js test scripts and jsdom for DOM-level smoke testing

There is no front-end framework, bundler or server-side application in this branch. The `build` script validates the static deployment payload; it does not compile or generate a separate distribution directory.

## Run locally

Requirements: Node.js 20 or later and npm. This app is static; a local HTTP server is recommended for route and PWA testing.

```sh
git clone https://github.com/priyajitpaul4-cmyk/3rd-sem-CST.git
cd 3rd-sem-CST
npm ci
npm run build
npm test
python3 -m http.server 8080
```

Open <http://localhost:8080/>. `npm ci` installs the lockfile-pinned development dependency for the existing jsdom smoke tests. The site itself has no runtime package dependencies. Stop the local server with Ctrl+C.

## GitHub Pages deployment

The intended production URL is <https://priyajitpaul4-cmyk.github.io/3rd-sem-CST/>. The app uses relative resource paths and a `./` manifest start URL/scope, so it can run at that repository base path without a build step.

There is no custom `.github/workflows/` file in the reviewed source tree. GitHub Pages settings report a legacy branch deployment from `main:/`, HTTPS enabled. The latest Pages build record is for commit `15eef8c3a808c0bee17cd5415115813f07a7b8ba` (2026-12-13), while `main` is now at `c03b1e49b5c1558d9f4ced8d148180cddf3a8d8f` (2026-12-14). **Pages has not built the current `main` commit**, which explains why the production URL can still serve the earlier design. This PR does not trigger a deployment; request/approve a Pages rebuild for `main` before expecting the redesign at the live URL. If deployment configuration changes later, ensure the published root includes `index.html`, `css/`, `js/`, `data/`, `assets/`, `manifest.json` and `sw.js`.

## PWA and offline behavior

The manifest and service worker are configured for a same-origin app under the repository base path. The worker uses the `polycst-root-` cache namespace, removes only caches in that namespace plus the exact legacy `polycst-v1` cache used by this app, excludes `/polycst/` child resources, checks response status before caching and returns the cached app shell only for navigation requests. Missing scripts/styles are not replaced with homepage HTML. App data in localStorage is not cleared by worker updates.

These are implementation and simulated-test guarantees, **not real-device verification**. Browser install prompts, iOS home-screen behavior, actual offline cold-start/update migration, and device/browser-specific storage retention have not been tested here. See [`docs/QA_REPORT.md`](docs/QA_REPORT.md).

## AI assistant limitations and security

- By default, the assistant searches the local syllabus and question-answer data; it is retrieval, not a hosted generative model, and cannot reliably answer beyond the loaded content.
- Optional Gemini/OpenAI-compatible provider settings use a user-supplied key stored in that browser's localStorage and send prompts directly to the configured provider. Browser storage is not a secure secret vault; anyone with access to that browser profile may retrieve the key. Do not use organizational/private keys this way.
- No private key or AI backend is included in this repository. Production generative AI access should go through an authenticated server-side service with rate limits and secret management.
- Provider availability, CORS policy, quotas and network connectivity are outside the app's control. Provider failures fall back to the built-in answer where possible.

## Tests and checks

```sh
npm ci
npm run build
npm test
```

`npm run build` validates that static deploy files and relative paths exist. `npm test` exercises hash routes, all five subject datasets, rendered papers/quizzes, correct-answer scoring, search, theme persistence, bookmarks/progress and service-worker cache isolation/offline fallback in jsdom/Node. These tests do not replace browser, accessibility, visual, performance or physical-device testing.

## Project structure

```text
.
├── assets/                 # PWA icon files
├── css/styles.css          # Core component styles
├── css/design-system.css   # Navy/white responsive design system
├── data/                   # Syllabus, five courses, PYQs and quiz bank
├── docs/
│   ├── PROJECT_AUDIT.md
│   ├── QA_REPORT.md
│   ├── project-banner.svg
│   └── screenshots/        # Genuine browser screenshot capture checklist
├── js/app.js               # SPA routes, rendering, storage and interactions
├── js/assistant.js         # Offline retrieval and optional provider adapter
├── test/                   # SPA, service-worker and static payload checks
├── index.html
├── manifest.json
└── sw.js
```

## Known limitations and roadmap

- No browser-produced screenshots, browser automation, live console inspection or real-device PWA test is available in this environment.
- The two-application Vite/PolyCST migration described in the request is not present in this checked-out revision; only the existing root PolyCST application is preserved.
- Academic papers are retained from the existing dataset and not independently checked against the source PDFs in this task.
- The app has no hosted backend, account sync or cross-device progress sync. Browser storage is local to each profile/device.
- Future improvements: provide reviewed source citations for question papers; add browser-level visual/accessibility tests; verify install/offline update flows on Android/iOS; consider a secure AI backend; add genuine responsive screenshots; and assess whether a second application should be introduced only after its approved migration plan and source are available.

## Contributing

1. Open an issue describing the user impact or academic source for the proposed change.
2. Preserve existing data and test direct routes, mobile behavior and the `/3rd-sem-CST/` base path.
3. Run `npm ci`, `npm run build` and `npm test`.
4. Submit a focused pull request with test results and note any browser/device checks that were not performed.
5. For academic corrections, cite a verifiable syllabus or question-paper source. Never include API keys, private data or generated fake screenshots.

## Project maintainer

Repository: [priyajitpaul4-cmyk/3rd-sem-CST](https://github.com/priyajitpaul4-cmyk/3rd-sem-CST). Contributions and source-backed corrections are welcome.

## License

No license file or license grant is present in this repository. No open-source reuse license is implied; please contact the project maintainer before redistributing the source or its academic content.
