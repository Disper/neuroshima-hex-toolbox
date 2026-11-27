# tile-randomizer Specification

## Purpose
Draw tiles one at a time from a seeded, shuffled army deck, with army-specific deck rules for Iron Gang and Merchants Guild.

## Requirements

### Requirement: Deck construction
The draw deck SHALL contain each non-excluded tile repeated `count` times; HQ tiles are placed by players and SHALL NOT be drawn unless defined as regular tiles. The deck SHALL then be shuffled from the deck code.

#### Scenario: Excluded tiles
- **WHEN** a tile has `excludeFromDeck: true`
- **THEN** it never appears in the draw sequence

### Requirement: Drawing
The draw screen SHALL show the deck code, a progress bar with drawn/remaining counts, a Draw button, the last drawn tile in a spotlight, the drawn history (newest first, older ones dimmed), and a collapsible list of remaining tiles sorted by category. When the deck is empty it SHALL show a completion state with "Draw again" (reset) and "New deck" (back to setup).

#### Scenario: Draw a tile
- **WHEN** the user taps Draw
- **THEN** the next tile in the shuffled order becomes the last drawn tile and the remaining count decreases by one

#### Scenario: Reset
- **WHEN** the user taps Reset
- **THEN** the deck is rebuilt from the same code and drawing restarts from the first tile in the same order

### Requirement: Iron Gang Hook rule
For Iron Gang, the deck SHALL be adjusted before shuffling according to the Hook digit of the code: with `0` the Hook tile is removed; otherwise one instance of the named tile is removed so Hook takes its place. A banner SHALL explain which variant is active.

#### Scenario: Hook replaces Officer
- **WHEN** the code ends with `3`
- **THEN** the deck contains Hook and one fewer Officer, and the banner names Officer

### Requirement: Merchants Guild Reconnaissance
For Merchants Guild, once one Scout/Squad Leader has been drawn the screen SHALL offer "Shuffle Reconnaissance 1", and once two have been drawn "Shuffle Reconnaissance 2". Each action SHALL insert the corresponding Reconnaissance tile at a position among the not-yet-drawn tiles derived from the deck seed and a fixed salt, so the position is the same on every device. Each Reconnaissance can be shuffled in once per deck reset.

#### Scenario: Deterministic insert
- **WHEN** two players with the same code shuffle in Reconnaissance 1 at the same draw position
- **THEN** it lands at the same position in both decks
