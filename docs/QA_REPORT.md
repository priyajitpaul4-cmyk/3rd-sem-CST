# QA report

**Date:** 2026-12-14 UTC

**Original redesign QA branch:** `arena/d072d7d4-3rd-sem-cst`

**Current README follow-up branch:** `arena/4ec9ba96-3rd-sem-cst`

**Application:** the existing static PolyCST SPA at the repository root.

## Commands executed

| Command | Result |
|---|---|
| `node --check js/app.js` | Passed |
| `node --check js/assistant.js` | Passed |
| `node --check sw.js` | Passed |
| `python3 -m json.tool manifest.json` | Passed |
| `npm ci` | Passed — installed from `package-lock.json`; audit reported zero vulnerabilities |
| `npm run build` | Passed — static deploy payload/path check (not a bundler build) |
| `npm test` | Passed — SPA/jsdom and service-worker simulation tests |
| `npm run check` | Passed — static build validation and full test suite |
| `npm audit --omit=optional` | Passed — 0 vulnerabilities |
| HTTP smoke of root, CSS, JS, subject data, manifest, worker and icon via local static server | Passed — all returned HTTP 200 |
| `gh pr checks 2 --repo priyajitpaul4-cmyk/3rd-sem-CST` | No checks reported for the PR branch |
| `gh pr checks 3 --repo priyajitpaul4-cmyk/3rd-sem-CST` | No checks reported for the follow-up PR branch |
| `gh api repos/priyajitpaul4-cmyk/3rd-sem-CST/pages` | Passed — Pages configured for `main` `/`, HTTPS on, status `built` |
| `gh workflow list --repo priyajitpaul4-cmyk/3rd-sem-CST` | Passed — GitHub Pages `pages-build-deployment` workflow listed; no custom workflow file in checkout |
| `gh run list --repo priyajitpaul4-cmyk/3rd-sem-CST --workflow pages-build-deployment --limit 5` | Passed — most recent observed run succeeded before this work; not this branch's deployment |

## Passed checks

- Rendered the home page, subjects list, all five subject pages, representative unit routes, PYQ index and filters, four representative paper routes, practice, bookmarks, settings and assistant route.
- Subject content loaded: CST201 (5 units / 18 topics), CST203 (5 / 20), CST205 (4 / 20), CST207 (5 / 18), CST209 (4 / 20).
- Existing Q&A counts checked for each subject (81, 72, 65, 82, 66 respectively); 28 PYQ paper entries and 87 quiz questions loaded.
- Quiz answer selection and a correct-answer score of 1 were checked; Q&A disclosure, stored PYQ answer reveal, previous/next topic navigation and table rendering were checked.
- Topic completion and bookmarks were written to the existing `pcst_` localStorage namespace, exposed in the saved list, and an unsave action was checked.
- Direct topic-anchor and previous/next topic routes, persisted theme switching, topic search, source-supported PYQ year filter and dashboard-derived progress/recent activity checked.
- Offline assistant retrieved the AVL tree syllabus topic, and clear-conversation behavior was checked without configuring an external provider.
- Worker simulation checked cache versioning, preservation of sibling/unrelated caches, `/polycst/` exclusion, update activation message, offline navigation shell, no HTML fallback for missing JS, and no caching of HTTP 404 responses.
- Static deployment file references, relative manifest start/scope and service-worker cache namespace checked.

## Failed and corrected checks

- The original smoke test expected network-served scripts at `localhost:8080` and failed when run directly without starting a server. The test now inlines repository scripts into jsdom for deterministic local tests. It passes as `npm test` without a server.
- An initial theme persistence assertion compared a JSON-serialized localStorage value to an unquoted string. The assertion was corrected to parse the stored JSON and passes.
- Initial static smoke execution before these test fixes is not counted as a product pass; final test results are the runs after the fixes.

## Devices, browsers and tests not performed

- **Browsers tested:** none. jsdom emulates DOM behavior; it is not a browser engine.
- **Physical devices tested:** none. No 320–480 px device, tablet, mobile landscape, touch, keyboard-only, screen-reader, or high-contrast browser testing was possible.
- **Screenshots:** not captured; the environment has no browser binary or screenshot automation utility. See [`screenshots/README.md`](screenshots/README.md) for the exact capture checklist.
- **PWA:** service-worker logic was simulated in Node. No real install prompt, live HTTP cache, airplane-mode cold start, old-browser worker migration, push/update race, or Android/iOS home-screen installation was verified.
- **Live Pages:** not inspected from a browser during local QA. Production deployment status is not inferred from local tests.
- **Accessibility:** semantic control updates and keyboard-relevant behavior are covered by code review and DOM tests only; no automated accessibility scanner or assistive technology test was run.
- **Security/provider:** no API key or external AI provider request was used. Provider network/CORS/quota failure behavior was reviewed in source but not exercised against a live provider.
- **Architecture:** no Vite build or second `/polycst/` app smoke test applies because neither app/framework exists in the inspected branch. The worker explicitly avoids that child path in case it is introduced later.

## Remaining risks

- Pages API reports branch `main`, path `/`, HTTPS enabled, and status `built`; root-relative assets match this deployment source. The latest observed built-in Pages run predates this PR. The live site was not opened in a browser and this branch was not deployed.
- The full view requires manual cross-browser layout, keyboard, screen-reader, 320 px, tablet, landscape and dark-mode validation.
- PWA installability and offline behavior need real-browser/device verification. The SVG source plus PNG app icons are present, but platform-specific acceptance is untested.
- Existing syllabus/PYQ academic material was preserved, not source-verified against board PDFs in this update.
- Provider keys saved by a user in browser localStorage are not secure; a server-side provider proxy is needed for production secret handling.
- GitHub Pages production deployment was not triggered; a PR does not deploy when publishing is tied to `main`.

## GitHub workflow/permission status

There is no custom workflow file in the checked-out source. No Actions workflow file was edited or pushed, so an Actions workflow-write permission check was not needed. The Pages settings and latest build were queried with `gh`; see the post-merge audit below. The requested repository description/topics update was attempted with `gh repo edit`, but GitHub returned HTTP 403 `Resource not accessible by integration`; no repository metadata was changed.

## Post-merge deployment audit (2026-12-14)

- PR #2 (`Upgrade CST Learning Hub UI, PWA and Documentation`) is **already merged** into `main` at `c03b1e49b5c1558d9f4ced8d148180cddf3a8d8f`.
- The current Pages configuration is `legacy`, source `main` / repository root, HTTPS on, status `built`.
- The latest Pages build record is still commit `15eef8c3a808c0bee17cd5415115813f07a7b8ba` from 2026-12-13, not the current `main` commit from 2026-12-14. GitHub has no Pages build recorded for the merged redesign commit. That stale published build is the concrete deployment gap behind the unchanged production URL.
- The current Arena branch started at the same commit as `main`; its initial diff against `main` was empty. This follow-up adds the README demo badge/fallback, a static link check, and this deployment-audit note.
- No uploaded ZIP was present in the checkout or available workspace paths (`/mnt/data` is absent), so comparison of an uploaded archive was not possible.
- The merged PR cannot be amended with this branch's README change. A separate, narrowly scoped follow-up PR #3 was opened for the README/demo-link and deployment-audit changes; it does not duplicate the already-merged redesign work. No Pages rebuild or deployment was triggered because approval was explicitly withheld.
