# Genuine screenshot capture checklist

Screenshots must come from the running 3rdSem Nexus app in a real browser. **No generated mockups, recreated UI, or fabricated screenshots.** The current workspace has no Chromium/Chrome/Firefox binary or Playwright/Puppeteer installation, so the screenshots below are not present and no visual/device QA is claimed.

## Capture targets

- [ ] `desktop-dashboard.png` — home, 1440 × 1000, light theme; show install and Live Demo CTAs.
- [ ] `desktop-subjects.png` — `#/subjects`, 1440 × 1000.
- [ ] `desktop-learning.png` — a real unit route with a topic expanded and its PDF action visible.
- [ ] `desktop-pyq.png` — real paper in its contextual page; capture the browser print preview separately only if genuinely generated.
- [ ] `desktop-videos.png` — actual subject/unit filters and labeled topic-based YouTube search results.
- [ ] `desktop-chat-collapsed.png` — FAB and tooltip focus state at bottom right.
- [ ] `desktop-chat-open.png` — actual offline retrieval answer and visible local-assistant status.
- [ ] `mobile-dashboard-390.png` — home, 390 × 844 portrait.
- [ ] `mobile-chat-open-390.png` — assistant drawer and real response, 390 × 844 portrait.
- [ ] `mobile-video-guide-390.png` — course/unit/topic filters, 390 × 844 portrait.
- [ ] `mobile-nav-320.png` — navigation and FAB at the narrow 320 px viewport.
- [ ] `dark-mode.png` — real app route in dark mode.

## Capture procedure

1. Run `npm ci`, then `npm run check`.
2. Serve the repository root over HTTP with `python3 -m http.server 8080` and open the app at its repository base path where possible.
3. Use browser device emulation or actual devices at 320/360/390/430 px, plus tablet and desktop. Check for horizontal overflow, drawer/nav overlap, safe-area/keyboard overlap, focus visibility and console errors.
4. For actual PDF QA, use the browser print dialog → **Save as PDF**, then inspect text selection, headings, code/table wrapping and page breaks. Do not substitute a fabricated preview image.
5. Capture only the real rendered page. Save reviewed original PNGs here and use the exact filenames above; do not include unreviewed or sample-generated images.
