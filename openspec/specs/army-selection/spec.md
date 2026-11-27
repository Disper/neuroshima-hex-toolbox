# army-selection Specification

## Purpose
Let two players secretly choose armies on one device and reveal them together.

## Requirements

### Requirement: Selecting two armies
The Army Selection tab SHALL show a compact grid of army cards (HQ image and name). Tapping an unselected army SHALL assign it as pick 1, then pick 2; tapping a picked army SHALL unpick it. When two armies are picked, other cards SHALL be disabled and a "Ready" button SHALL become enabled.

#### Scenario: Unpick
- **WHEN** the user taps the army marked "1"
- **THEN** it is unpicked and the former pick 2 becomes pick 1

### Requirement: Hidden reveal
Pressing Ready SHALL open a screen that hides the picks until the user taps Reveal; Reveal toggles to Hide. The revealed view SHALL show both armies with their pick numbers, HQ images and accent-colored names, plus a button to open the Tile Counter for these two armies.

#### Scenario: Open counter from reveal
- **WHEN** the user taps "Open Tile Counter" on the revealed screen
- **THEN** the counter opens for both armies, and its Back returns to the reveal screen
