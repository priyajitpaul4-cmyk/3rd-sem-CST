# 3rdSem Nexus upgrade — QA report

**Date:** 2026-12-14 UTC
**Application:** the existing root-level static SPA; academic datasets and legacy persistence identifiers retained.

## Automated / static checks

| Command or check | Result |
|---|---|
| `npm ci` | Passed; jsdom dependencies installed, 0 vulnerabilities reported by install audit |
| `npm run check` | Passed; static payload check, representative routes and content flows, quiz, filters, localStorage, assistant retrieval, video catalog/searches/bookmarks, print-hook smoke and worker VM simulation |
| `npm audit --omit=optional` | Passed; 0 vulnerabilities |
| `node --check js/app.js`, `js/assistant.js`, `sw.js` | Passed |
| `python3 -m json.tool manifest.json` | Passed |
| `git diff --check` | Passed |
| Local HTTP smoke at `0.0.0.0:8080` | Passed: `/`, app HTML, Nexus stylesheet, app JS, CST209 dataset, manifest, worker, SVG icon and maskable PNG all returned HTTP 200 with nonempty bodies |
| Responsive visual run at 320/360/390/430 px, tablet and desktop; keyboard/screen-reader, real print-to-PDF, native installation and physical-device offline test | Not performed: no browser engine or automation/device harness was available |
| GitHub push / PR | Pushed active branch `arena/47785c6c-3rd-sem-cst`; PR [#4](https://github.com/priyajitpaul4-cmyk/3rd-sem-CST/pull/4) opened to `main`; intentionally not merged or deployed |

`npm run check` is repository-level automated testing, not a browser build, visual test or production deployment.

## Feature-specific verification

- **Identity:** branded HTML shell and titles, About/footer/home, project banner, SVG identity directions, 3SN manifest and app icons; exact tagline and exact Live Demo URL are regression-checked.
- **Compatibility:** keeps `pcst_*` storage keys, `window.PolyCST` integration and `polycst-root-` worker-cache prefix. Cache version advances to `v3`; prior namespaced caches are cleaned by the existing app-owned activation routine and localStorage is untouched. `assets/polycst-icon.svg` remains a Nexus-branded compatibility alias.
- **Assistant:** starts collapsed in the UI; accessible title/controls, local-vs-user-configured provider status, context, suggested prompts, retrieval, copy, loading/errors and confirmed clear are retained or clarified. Default answer source is local syllabus/Q&A retrieval; optional user keys still go directly to the configured provider from the browser and are not secure secrets.
- **Video guide:** derives course/unit/topic entries only from the five repository datasets. Search, subject/unit filters, saved searches and recent history use local browser storage. Links are labeled YouTube searches; no video ID, channel, duration, thumbnail or verification claim is fabricated.
- **Print/PDF:** contextual controls select topic notes, unit notes/Q&A, actual paper content, and actual quiz review. A print header adds 3SN, title and current date/time; print styles suppress navigation and controls, display existing Q&A discussions, preserve selectable text, wrap code/tables, and request A4/page numbering where supported. Automated tests exercise the target selection and header hooks only; actual browser pagination/output still requires inspection.
- **Install:** dashboard action calls the native prompt when supported and gives browser-menu guidance otherwise. Real browser/OS installability is not asserted by jsdom.
- **Academic data:** smoke suite observed five subjects, 23 syllabus units combined, 96 topics, 366 unit-level Q&A entries, 28 paper records and 87 quiz items; no course data files were changed.

## Screenshot status

No app-state screenshots are included or claimed. The SVG identity comparison is a design document, not a screenshot of the application. See [`docs/screenshots/README.md`](screenshots/README.md) for genuine browser/device capture targets and the remaining visual/PDF QA checklist.
