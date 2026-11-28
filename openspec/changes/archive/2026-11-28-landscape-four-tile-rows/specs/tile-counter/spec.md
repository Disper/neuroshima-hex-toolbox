# Spec Delta

## MODIFIED Requirements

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
