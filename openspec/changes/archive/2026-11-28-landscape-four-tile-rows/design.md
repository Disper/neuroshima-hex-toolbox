# Design

## Context

`src/components/CounterMode.tsx` uses one constant, `COUNTER_TILE_GRID = 'grid grid-cols-3 lg:grid-cols-4 …'`, for every tile grid: remaining tiles (flat and per category), the drawn pile (`CounterDrawnColumn`) and the Partisans trap markers (`PartisanTrapsBlock`). The layout switch between stacked and side-by-side is already done in JS by `useCounterWideLayout()` with the media query `(min-width: 1024px), (orientation: landscape) and (min-width: 560px)`. Tiles render with `TileCard small`, so they shrink with their grid cell. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Column count follows the same signal as the side-by-side layout, so they can never disagree.
- An automated, agent-runnable check (Playwright) proves 4-per-row in landscape and 3-per-row in portrait.

**Non-Goals:**
- Changing Army view / Draw mode grids, `TileCard` sizing, or the wide-layout media query itself.
- Native Android app (separate repository).

## Decisions

1. **Drive columns from `useCounterWideLayout()` instead of a CSS breakpoint.**
   Replace the constant with a helper `counterTileGridClass(wide: boolean)` returning `grid grid-cols-4 gap-1.5 sm:gap-2` when wide and `grid grid-cols-3 lg:grid-cols-4 gap-1.5 sm:gap-2` otherwise (the `lg:` part is harmless when stacked since stacked never happens ≥1024px, but keeps the old fallback). Pass `wide` to `CounterDrawnColumn` and `PartisanTrapsBlock` as a prop.
   *Alternative:* Tailwind v4 `landscape:grid-cols-4`. Rejected: landscape viewports under 560px are still stacked, so the CSS variant would give 4 columns in a stacked layout, and it duplicates the breakpoint logic. A custom `@custom-variant` with the full query was also considered, but keeping one source of truth (the JS hook already decides the layout) is simpler.

2. **Tighten the column divider on narrow wide layouts.** `colClass` uses `pl-8` (32px) and the outer grid `gap-4`. On a 640–844px landscape phone this costs ~48px. Change to `pl-3 sm:pl-6 lg:pl-8` so each army half gets more width for 4 tiles. Pure spacing; no behavior change.

3. **Test hook: `data-testid="counter-tile-grid"`** on each tile grid element (with `data-army-index="0|1"`). The Playwright check counts tiles in the first row by grouping the grid's children by `offsetTop` (robust to gaps and tile sizes).

4. **Playwright as a dev dependency** (`@playwright/test`, Chromium only). `playwright.config.ts` resolves the port as `Number(process.env.DISP_PORT)` when set, otherwise asks the OS for a free port (listen on port 0, read it, close) — never a fixed port. Its `webServer` runs `npm run build && npx vite preview --port <port> --strictPort` (vite.config.ts already honors `DISP_PORT`). Add `npm run test:e2e`. The e2e run is not part of the finalize checks (`npm ci && npm run build`), so deploy stays unaffected. Screenshots are written to `test-results/` (gitignored).

## Risks / Trade-offs

- [Tiles become small on 560–700px landscape screens (~55–65px wide)] → `TileCard small` already handles small cells; spacing tweak in Decision 2 recovers width; Playwright screenshots at 640×360 and 844×390 are saved for review, and a human check is listed under "Check after deploy".
- [Playwright browsers not cached on the machine] → task runs `npx playwright install chromium` first; network is needed once.
- [Extra devDependency enlarges `npm ci`] → acceptable; dev-only, not shipped in the bundle.

## Migration Plan

Pure front-end change, deployed by the existing GitHub Pages workflow on push to `main`. Rollback = revert the commit. The PWA service worker picks up the new build on next load.
