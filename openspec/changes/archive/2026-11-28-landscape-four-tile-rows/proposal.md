# Proposal

## Why

When a phone is held horizontally in the Tile Counter, the two armies are shown side by side, but each army's tile grid still uses 3 columns (4 columns only kick in at the `lg` breakpoint, ≥1024px). Landscape phones are almost always narrower than 1024px, so players see long, 3-wide columns and have to scroll more than necessary. Four tiles per row fit comfortably in each half of a landscape screen.

## What Changes

- In the Tile Counter, whenever the side-by-side (wide) layout is active — which already covers phones/tablets in landscape with width ≥ 560px — each army's tile grids (remaining tiles, per-category remaining tiles and the drawn pile) SHALL use 4 columns instead of 3.
- The stacked (portrait) layout keeps 3 columns; desktop (≥1024px) keeps its existing 4 columns.
- Spacing in the side-by-side layout may be tightened on narrow landscape screens (smaller column divider padding / tile gap) so 4 tiles stay legible.
- Add a Playwright-based screenshot/layout check (dev-only, run with `npx`, server on `$DISP_PORT` or port 0) that asserts 4 tiles per row in landscape phone viewports and 3 in portrait.

### Assumptions (automode)

- "Rows of an army" refers to the Tile Counter screen — the only screen showing two armies' tile grids, and the one with an explicit landscape layout. Other grids (Army view, Draw mode) already reach 4 columns at `md` (≥768px), which most landscape phones meet; they are out of scope.
- "Android view" means the app running on Android (browser or installed PWA). The native Android app lives in the separate `neuroshima-hex-toolbox-mobile` repository, whose generator only consumes data, i18n and assets from this repo — its layout is not changed here. If that app has its own counter grid, it needs a matching change in that repo (see Check after deploy).
- Trigger is the existing wide-layout media query (`(min-width: 1024px), (orientation: landscape) and (min-width: 560px)`), not a new breakpoint, so the 4-column grid and side-by-side layout always switch together.
- `vite.config.ts` already reads `DISP_PORT`; no port change needed.

## Capabilities

### New Capabilities

_None._

### Modified Capabilities

- `tile-counter`: the "Responsive layout" requirement gains the column count per layout (4 tiles per row in side-by-side layout, 3 in stacked).

## Impact

- `src/components/CounterMode.tsx` — `COUNTER_TILE_GRID` becomes layout-dependent; tile grid components receive the wide-layout flag (or the grid class).
- Dev tooling: a Playwright check (`playwright.config.ts`, `e2e/`, `@playwright/test` dev dependency); no runtime dependency changes.
- `VERSION`, `src/version.ts`, `src/releaseNotes.ts` — patch bump with a bilingual release note at finalize.
- No data, i18n strings, deck codes or offline behavior affected.

## Check after deploy

- On a real Android phone (Chrome and installed PWA), open Tile Counter with two armies, rotate to landscape: each army shows 4 tiles per row, tiles are legible and tappable.
- Rotate back to portrait: stacked layout with 3 tiles per row.
- Check whether the native Android app (`neuroshima-hex-toolbox-mobile`) also needs the 4-column landscape grid; if so, open a change in that repo.
- On narrow landscape phones (~640px wide) tile names truncate to a few characters (e.g. "(6) Ba…"); confirm this is acceptable.
- `npm run lint` still reports 3 errors that predate this change (`App.tsx`, `TileCard.tsx`, `locale.tsx`); this change adds none. Fix separately if wanted.
