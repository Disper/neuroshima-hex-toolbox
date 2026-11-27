# tile-flip Specification

## Purpose
Decide who goes first with a two-sided "coin" using Beasts artwork (Vulture vs Tails/HQ).

## Requirements

### Requirement: Flip
The Tile Flip tab SHALL show both sides and a Flip button. Flipping SHALL choose a winner with 50/50 probability, animate a gentle shake for 3 seconds, then enlarge the winner (scale 1.2) and shrink and dim the loser (scale 0.78).

#### Scenario: Flip in progress
- **WHEN** a flip animation is running
- **THEN** the Flip button is disabled

#### Scenario: Flip again
- **WHEN** a result is shown and the user taps Flip
- **THEN** a new flip starts from neutral scale
