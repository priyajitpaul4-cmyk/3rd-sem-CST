# Project audit — 3rdSem Nexus (historical repository audit plus implementation notes)

**Audit baseline:** branch `arena/d072d7d4-3rd-sem-cst`, commit `f9e2f2b2e43a4d574b6c16c327b7e1332bd26851` (2026-12-14).

## Baseline architecture and branch inventory (original audit)

- This checkout contains one plain HTML/CSS/JavaScript single-page application (PolyCST), with hash-based routing and academic data loaded as classic scripts. There is no Vite project, package manifest/lockfile, `vite.config`, `/polycst/` sub-application, GitHub Actions workflow, or Pages configuration file in the inspected tree.
- Tracked app files are `index.html`, `css/styles.css`, `js/app.js`, `js/assistant.js`, `data/{syllabus,cst201,cst203,cst205,cst207,cst209,pyq,quiz}.js`, `manifest.json`, `sw.js`, and `test/smoke.js`; the README is currently one line.
- The checkout is shallow/grafted. Local refs expose `main` and the active Arena branch at the same base commit. `git ls-remote --heads origin` also showed `main` and `arena/6de56f2f-3rd-sem-cst`; that remote Arena tree was fetched to `FETCH_HEAD` (without switching branches) and compared with this baseline. Its tracked file list and architecture match; the only baseline difference is one CSS line. No separate Vite app, `/polycst/` app or migration plan was found on either remote head. The single app should therefore remain at the repository Pages root (`/3rd-sem-CST/`); adding or replacing an assumed second app would risk inventing an architecture not present in the reviewed branches.
- Existing app source is plain static code and needs no bundler. GitHub Pages supports the relative asset paths at the repository base path.

## Existing functionality and academic data

- Five course datasets are present: CST201 C, CST203 Python, CST205 Data Structures, CST207 Computer System Organization, CST209 Algorithms. Each defines unit/topic explanations, course details, topic Q&A and additional revision content.
- The syllabus includes course and exam-pattern metadata. The PYQ archive describes eight paper sessions in its source comment and stores paper/question data; quiz data provides subject-tagged MCQs, explanations and answers.
- The SPA includes home/subject/unit routes, topic accordions, exam Q&A expand/collapse, PYQ subject/year filters and paper routes, practice quizzes with feedback/scoring/review, local topic bookmarks, unit completion flags, search, theme selection, settings, an offline syllabus retrieval assistant and optional user-configured direct-to-provider AI calls.
- Academic source data is substantial and must be preserved unchanged unless a factual correction can be verified. “Extra revision” material is distinguished in the UI from PYQ material.

## UI/UX and mobile findings

- Existing styling has useful responsive primitives, but the UI uses a purple-to-pink gradient identity inconsistent with the requested navy/white educational product, emoji-only iconography, dense navigation, small labels, a one-column desktop content layout, and a splash screen that delays interaction.
- Desktop sidebar appears only at 960px and there is no persistent desktop top-level page structure or dashboard hierarchy. Content max-width is 1200px.
- A fixed mobile bottom bar is present and accounts for safe-area insets, but overlay chat/FAB positioning competes with it. Need validate narrow widths and landscape; scrollable tables/code and focus states need clear treatment.
- The application has no use of a consistent external icon library; avoid introducing a dependency solely for icons.

## Bugs and technical risks identified

- No npm scripts/package metadata; the existing smoke test imports `jsdom`, but jsdom is not available in the checkout and dependencies are not declared. There are no automated build/test scripts or CI workflows.
- The current service worker's `activate` handler deletes every cache on the origin other than its own. That is unsafe if another app/worker ever shares the host. Its fetch fallback can return the app HTML for failed scripts, styles, images, and unrelated requests, and it caches error responses without checking status/scope.
- Service worker registration uses a relative URL (appropriate for this root app) but has no visible update handling. The manifest uses an embedded SVG data URI icon; app-icon compatibility is uncertain.
- Stored progress only records a unit-level completed boolean, not topic completion or recent activity; no computed dashboard progress exists. Local-storage errors are silently swallowed (safe from crashes but invisible to the user).
- PYQ filters render as clickable spans rather than keyboard-operable controls; QA toggles are also non-semantic clickable divs. Clear-data actions do not consistently refresh the active view.
- Chat is docked and has no clear/conversation copy controls; provider keys may be stored in browser localStorage and sent directly to external providers. This must be clearly described as unsuitable for production secrets.
- No separately addressable browser routes are expected because navigation is hash-based; direct loading of hashes should be checked. History/back handling, form keyboard interactions and screen-reader state need QA.

## PWA/offline findings

- A manifest and service worker exist and precache all major content scripts and UI resources. The current worker lacks cache ownership isolation and safe fetch handling and can break sibling apps' offline caches.
- Offline navigation currently falls back to cached `index.html`, but its generic fallback is unsafe for non-navigation assets. Cache installation is all-or-nothing and lacks migration-aware namespacing.
- There are no real-device install/offline tests or screenshots at baseline. GitHub Pages provides HTTPS in production; local service workers require localhost/HTTPS.

## Testing gaps

- One jsdom route smoke test covers multiple SPA pages, a quiz answer, QA toggle and data presence, but dependency setup is absent and it does not assert actual progress, bookmark persistence, themes, service worker scope/cache behavior, keyboard access, overflow, search correctness, or browser console/network errors.
- No Vite build or second-app smoke test is applicable to this repository state. No browser automation or browser screenshot tool is installed in the available workspace as audited.
- Need add dependency-free Node checks where practical; if browser DOM tooling can be installed reproducibly from npm within the environment, execute the existing test too. Browser screenshots must not be fabricated.

## Recommended implementation sequence

1. Keep the existing single static app and academic datasets intact; document the actual repository architecture and branch limitations.
2. Introduce a shared navy/white design system, clear desktop dashboard, semantic/accessible controls, proper responsive spacing, and retain all existing routes/features.
3. Track topic completion and recent study activity without resetting existing localStorage keys; calculate dashboard progress only from actual user activity.
4. Improve PYQ and quiz controls and assistant feedback/copy/clear/key-safety communication.
5. Version and scope the service worker/cache to this app only, cache only successful same-origin app resources and use navigation-only offline fallback; add compatible local icon files.
6. Rewrite project documentation, add reproducible tests/QA report, run available checks, and document limits including browser screenshot and device PWA verification.
7. Review deployment assumptions against the actual Pages root path. Do not add workflows without checking permissions or deploying without explicit approval.


## 3rdSem Nexus follow-up (2026-12-14)

The project remains the same static single-page application and keeps its existing academic datasets, `pcst_*` localStorage keys, `window.PolyCST` integration object, and `polycst-root-` cache namespace for compatibility. The visible product identity is now **3rdSem Nexus (3SN)** with the tagline “Your Complete Semester Learning Companion”. A new scoped service-worker cache version precaches the Nexus icon assets and additive stylesheet without clearing user data. The floating local retrieval assistant, install CTA, syllabus topic search guide, and context-aware browser print output are implemented in the root app.

YouTube entries are topic-based search URLs only; this source environment cannot verify individual YouTube videos or thumbnails. Browser screenshots, real mobile breakpoints and device install/print behavior are not claimed. Consult `docs/QA_REPORT.md` for checks and limitations for this feature branch.
