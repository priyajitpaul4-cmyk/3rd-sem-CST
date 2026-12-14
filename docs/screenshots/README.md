# Genuine screenshot capture checklist

Screenshots are intentionally not fabricated. The implementation sandbox did not provide Chromium, Chrome, Firefox, Playwright, or another browser screenshot capture utility. Capture these files from the actual served app before presenting them as product screenshots:

- [ ] `desktop-dashboard.png` — `/3rd-sem-CST/`, 1440 × 1000, light theme
- [ ] `desktop-subjects.png` — `#/subjects`, 1440 × 1000
- [ ] `desktop-learning.png` — one real unit route with a topic expanded, 1440 × 1000
- [ ] `desktop-pyq.png` — `#/pyq`, with a genuine subject/year filter selected
- [ ] `desktop-quiz.png` — a quiz question with actual answer feedback
- [ ] `mobile-dashboard.png` — home dashboard, 390 × 844 portrait
- [ ] `mobile-subjects.png` — subject list, 390 × 844 portrait
- [ ] `mobile-ai-assistant.png` — assistant open with a real syllabus retrieval answer, 390 × 844
- [ ] `dark-mode.png` — dashboard or learning page in dark mode, 1440 × 1000

## Capture steps

1. Install the locked development dependencies and run `npm run build && npm test`.
2. Serve the repository root over HTTP (`python3 -m http.server 8080`) and open the app at the exact repository prefix in a browser or local test server that maps it to `/3rd-sem-CST/`.
3. Verify each page is fully rendered, correct at the named viewport, and has no console errors before capture.
4. Use the browser's screenshot tool/device emulation (not a recreated HTML mockup). Keep browser chrome out of the image unless documenting installation behavior.
5. Save the original PNGs in this directory, use the exact filenames above and link them from the README gallery only after review.
6. Check mobile portrait and landscape screenshots for clipping, keyboard overlap, safe-area spacing and horizontal overflow.
