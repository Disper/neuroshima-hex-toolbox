# offline-pwa Specification

## Purpose
Installable, offline-capable PWA built for two hosting targets.

## Requirements

### Requirement: Service worker precache
Production builds SHALL generate a Workbox service worker (`dist/sw.js`, via `scripts/build-pwa.mjs`) that precaches the whole bundle (files up to 8 MB) and serves `index.html` as the navigation fallback. The worker SHALL be registered only in production, once, after page load.

#### Scenario: Offline use
- **WHEN** the app has been loaded once and the device goes offline
- **THEN** the app still loads and all tools work

### Requirement: Offline-ready badge
When the service worker is active and precache is done, the footer SHALL show an "offline ready" status badge.

#### Scenario: Badge after first load
- **WHEN** service worker registration resolves in production
- **THEN** the offline badge appears in the footer

### Requirement: Hard refresh
The footer SHALL offer a Refresh button that unregisters all service workers, deletes all caches and reloads the page, falling back to a plain reload on error.

#### Scenario: Force update on mobile
- **WHEN** the user taps Refresh
- **THEN** caches are cleared and the latest deployed version loads

### Requirement: Dual base path
The same source SHALL build for the root path (`npm run build`, Vercel) and for `/hex-toolbox/` (`npm run build:ghpages`, GitHub Pages) via `VITE_BASE`. The web manifest SHALL use relative `start_url` and `scope` so it works under both.

#### Scenario: GitHub Pages deploy
- **WHEN** a commit is pushed to `main`
- **THEN** the deploy workflow builds with base `/hex-toolbox/` and publishes `dist/` into the `hex-toolbox/` folder of `Disper/disper.github.io`, keeping the other files in that repo
