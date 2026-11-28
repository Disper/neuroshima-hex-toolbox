# tile-counter Specification

## Purpose
Track which tiles both players have drawn from their physical decks during a game, so remaining tiles per army and category are visible.

## Requirements

### Requirement: Picking two armies
In the Tile Counter tab the user SHALL pick two different armies from the home grid; after the second pick the counter screen opens. The first pick SHALL be highlighted and cannot be picked again as the second army. After the first pick the search field SHALL be cleared and focused.

#### Scenario: Same army twice
- **WHEN** the first army is picked
- **THEN** its card is disabled for the second pick

### Requirement: Marking tiles drawn
Each army's deck SHALL start with all deck tiles as remaining. Tapping a remaining tile SHALL move one instance to the drawn pile; tapping a drawn tile SHALL move it back. "Reset both" SHALL restore both full decks and clear trap markers.

#### Scenario: Undo a mistaken tap
- **WHEN** the user taps a tile in the drawn pile
- **THEN** that instance returns to remaining

### Requirement: Summaries and display options
Each army SHALL show a summary with drawn/total count and remaining count per category present in the deck. The drawn pile SHALL be collapsible (closed by default). Options SHALL allow stacking identical tiles (default on, shown as "(n) Name") and splitting remaining tiles by category (default off).

#### Scenario: Stacked display
- **WHEN** "stack identical" is on and three identical tiles remain
- **THEN** one card with count 3 is shown

### Requirement: Responsive layout
The counter SHALL show the two armies side by side when the viewport is at least 1024px wide or in landscape with at least 560px width, and stacked otherwise; only one layout SHALL be rendered at a time. In the side-by-side layout every tile grid of an army (remaining, remaining per category, drawn pile) SHALL show 4 tiles per row; in the stacked layout it SHALL show 3 tiles per row.

#### Scenario: Phone in landscape
- **WHEN** a phone is rotated to landscape with width ≥ 560px
- **THEN** the armies are shown side by side

#### Scenario: Four tiles per row in landscape
- **WHEN** the counter is open on a landscape viewport of 844×390 (or any landscape viewport ≥ 560px wide) and an army has at least 4 remaining tiles
- **THEN** the first row of that army's remaining-tiles grid contains 4 tiles

#### Scenario: Three tiles per row in portrait
- **WHEN** the counter is open on a portrait viewport of 390×844
- **THEN** the armies are stacked and each army's remaining-tiles grid shows 3 tiles per row

#### Scenario: Desktop unchanged
- **WHEN** the viewport is at least 1024px wide
- **THEN** the armies are side by side with 4 tiles per row, as before

### Requirement: Wiremen Technology bonuses
For Wiremen, the counter SHALL show how many of each Technology bonus (Initiative 0, Initiative +1, Mother, Melee +1, Ranged +1) remain among the undrawn instant tiles, against the full-deck total.

#### Scenario: Bonus count decreases
- **WHEN** a Technology tile offering Ranged +1 is marked drawn
- **THEN** the remaining Ranged +1 count drops by one

### Requirement: Partisans trap markers
For Partisans, the counter SHALL show the trap marker pool (Mine, Smoke Screen, Drill, Medpack ×2, Net, Rabies, Paralysis — 8 markers) separately from the deck; tapping a marker SHALL toggle it used, and a status line SHALL show remaining/total.

#### Scenario: Toggle trap
- **WHEN** the user taps an unused Mine marker
- **THEN** it is shown as used and the remaining count drops by one
