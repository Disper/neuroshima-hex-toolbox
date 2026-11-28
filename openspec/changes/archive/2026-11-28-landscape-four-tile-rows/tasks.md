# Tasks

## 1. Playwright harness

- [x] 1.1 Add `@playwright/test` as a devDependency, run `npx playwright install chromium`, and add `"test:e2e": "playwright test"` to package.json; verify `npx playwright --version` succeeds
- [x] 1.2 Create `playwright.config.ts` (testDir `e2e/`, Chromium project) whose port is `DISP_PORT` if set, otherwise a free OS-assigned port (listen on 0), and whose `webServer` builds and runs `vite preview --port <port> --strictPort`; add `test-results/` and `playwright-report/` to `.gitignore`; verify `grep -nE "8080|8090|5173|4173" playwright.config.ts` finds nothing and `DISP_PORT=36305 npx playwright test --list` runs without error

## 2. Four-column counter grid in landscape

- [x] 2.1 In `src/components/CounterMode.tsx`, replace `COUNTER_TILE_GRID` with `counterTileGridClass(wide)` (`grid-cols-4` when wide, `grid-cols-3 lg:grid-cols-4` otherwise), pass `wideLayout` into `CounterDrawnColumn`, `PartisanTrapsBlock` and every remaining-tiles grid, and add `data-testid="counter-tile-grid"` plus `data-army-index` to each grid; verify `grep -n COUNTER_TILE_GRID src/components/CounterMode.tsx` returns nothing and `npm run build` passes
- [x] 2.2 Change `colClass` padding from `pl-8` to `pl-3 sm:pl-6 lg:pl-8` (outer grid gaps unchanged); verify `npm run build` and `npm run lint` pass (lint: 3 errors predate this change, none added)
- [x] 2.3 Write `e2e/counter-landscape.spec.ts`: from the home screen (Tile Counter is the default tab) pick two armies, then for viewports 844×390 and 640×360 (landscape) assert both armies' first `counter-tile-grid` has 4 tiles in its first row (children grouped by `offsetTop`), for 390×844 (portrait) assert 3, and for 1280×800 assert 4; also enable "split by category" in landscape and assert a category grid with ≥4 tiles shows 4 in its first row; save a full-page screenshot per viewport to `test-results/`; verify `DISP_PORT=36305 npm run test:e2e` passes
- [x] 2.4 Open the 844×390 and 640×360 screenshots with the Read tool and confirm tiles are not clipped or overlapping and the two armies are side by side; fix spacing and re-run 2.3 if not

## 3. Integration check

- [x] 3.1 Run `npm ci && npm run build` and `DISP_PORT=36305 npm run test:e2e`; verify both succeed and `openspec validate landscape-four-tile-rows --strict` passes

## Workflow follow-up

- Run `/disp:finalize` (patch bump of `VERSION`, `src/version.ts`, bilingual entry in `src/releaseNotes.ts`, archive, merge, push).
- After deploy, do the items under "Check after deploy" in proposal.md.
