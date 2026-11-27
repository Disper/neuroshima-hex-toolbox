# army-catalog Specification

## Purpose
Defines the static army and tile data that every tool in the app reads, and the army browsing UI (home army grid, search, army detail view).

## Requirements

### Requirement: Army data model
Each army SHALL be defined as static TypeScript data in `src/data/armies/<army>.ts` with an `id`, English `name`, `color`, `accentColor`, `description`, `hqAbility`, optional `hqImageUrl`, optional `multiHeadquarters` flag, and a list of `tiles`. Each tile SHALL have an `id`, English `name`, `category` (one of `hq`, `instant`, `soldier`, `implant`, `foundation`, `module`) and a `count`, and MAY carry `description`, `imageUrl`, `imageOverlayLabel`, `excludeFromDeck` and `displayWithHq`.

#### Scenario: Tile excluded from the deck
- **WHEN** a tile has `excludeFromDeck: true`
- **THEN** it is shown in the army view but is not added to any draw deck or counter deck

#### Scenario: Multi-headquarters army
- **WHEN** an army has `multiHeadquarters: true` (e.g. Dancer)
- **THEN** the Headquarters section lists only the army's `hq`-category tiles instead of a single synthetic HQ card

### Requirement: Army list order
The army registry (`src/data/armies/index.ts`) SHALL list the four base-box armies first (Outpost, Borgo, Hegemony, Moloch), followed by expansion armies in release-date order. The registry SHALL currently contain 26 armies, ending with Wiremen and Purifiers.

#### Scenario: Home grid order
- **WHEN** the home army grid is rendered without a search query
- **THEN** armies appear in registry order, starting with Outpost

### Requirement: Army search
The home screen SHALL provide a text filter that matches, case-insensitively, against both the English army name and the Polish official name.

#### Scenario: Search by Polish name
- **WHEN** the user types part of an army's Polish name
- **THEN** only armies whose English or Polish name contains the query are shown

#### Scenario: No match
- **WHEN** no army matches the query
- **THEN** a "no match" message containing the query is shown in place of the grid

### Requirement: Army card
Each army card on the home grid SHALL show the accent stripe, localized name, localized description (clamped to 3 lines), HQ image when available, and per-category deck counts (instant, soldier, implant, module, foundation), hiding categories with zero tiles. HQ tiles and `excludeFromDeck` tiles SHALL NOT be counted.

#### Scenario: Category badges
- **WHEN** an army has no implant tiles
- **THEN** its card shows no implant badge

### Requirement: Donation card
Outside of Army Selection mode, the home army grid SHALL end with a dashed donation link card that opens the fundraiser page in a new tab.

#### Scenario: Donation card hidden in selection mode
- **WHEN** the Army Selection tab is active
- **THEN** the donation card is not rendered

### Requirement: Army detail view
Selecting an army in Randomizer mode SHALL open an army view with the header (name, description, HQ special ability), a "start draw" button, and tile sections in the order HQ, Instant, Soldiers, Implants, Modules, Foundations, each showing its tile count. Tiles flagged `displayWithHq` SHALL be shown in the HQ section.

#### Scenario: Start drawing from army view
- **WHEN** the user taps the start-draw button
- **THEN** the app opens the deck setup screen for that army
