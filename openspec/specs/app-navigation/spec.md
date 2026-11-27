# app-navigation Specification

## Purpose
Single-page navigation: home feature tabs, internal screens, header breadcrumbs, and mapping of browser Back/Forward to app state.

## Requirements

### Requirement: Home feature tabs
The home screen SHALL offer five feature tabs in this order: Tile Counter (default), Tile Flip, Army Selection, Randomizer, Random Matchup. Switching tabs SHALL clear any partial army picks belonging to other tabs.

#### Scenario: Default tab
- **WHEN** the app loads
- **THEN** the home screen is shown with the Tile Counter tab active

#### Scenario: Switching tab clears picks
- **WHEN** the user has picked one counter army and switches to Army Selection
- **THEN** the counter pick is cleared

### Requirement: Internal screens
The app SHALL render one of these screens: `home`, `army`, `setup`, `draw`, `counter`, `selection-ready`, `random-matchup-result`. A screen that requires army or deck state SHALL only render when that state is present.

#### Scenario: Randomizer flow
- **WHEN** the user selects an army in the Randomizer tab, starts drawing, and confirms a code
- **THEN** the screens progress `home` → `army` → `setup` → `draw`

### Requirement: History API integration
Every change of screen, feature mode, selected army, deck code or picked armies SHALL be recorded as a versioned (`v: 1`) snapshot in `window.history`, so system/browser Back and Forward step through app states instead of leaving the page. A random-matchup reroll SHALL replace the current entry rather than push a new one.

#### Scenario: Mobile Back
- **WHEN** the user is on the draw screen and presses the system Back button
- **THEN** the app returns to the previous app state (setup) instead of closing the tab

#### Scenario: Invalid snapshot falls back
- **WHEN** a popped history state is missing, malformed or references armies that no longer exist
- **THEN** the app falls back to the nearest valid screen (`setup` when only the deck code is missing, otherwise `home`)

### Requirement: Header and breadcrumbs
The sticky header SHALL show the app icon and brand name (full on wide screens, short on phones) linking home, the language switcher, and — when an army or counter matchup is active — a breadcrumb trail (Armies / army / Setup / Draw, or Armies / A vs B / Tile Counter) using army accent colors.

#### Scenario: Brand returns home
- **WHEN** the user taps the brand in the header
- **THEN** the app goes to `home` and clears the selected army, deck code and all picks

### Requirement: Scroll reset
The window SHALL scroll to the top whenever the screen or home feature tab changes.

#### Scenario: Tab change scroll
- **WHEN** the user switches feature tabs while scrolled down
- **THEN** the page scrolls to the top

### Requirement: Counter return target
The Tile Counter's back action SHALL return to the screen it was opened from: Army Selection reveal, Random Matchup result, or home.

#### Scenario: Back to matchup result
- **WHEN** the counter was opened from the Random Matchup result screen and the user taps Back
- **THEN** the Random Matchup result screen is shown with the same two armies
