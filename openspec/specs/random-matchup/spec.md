# random-matchup Specification

## Purpose
Pick two different random armies for a game, so players can start a matchup without choosing themselves.

## Requirements

### Requirement: Random pick
The Random Matchup tab SHALL show a Randomize button and the size of the army pool. Randomizing SHALL pick two distinct armies uniformly from all armies and open the result screen.

#### Scenario: Distinct armies
- **WHEN** the user randomizes
- **THEN** Player 1 and Player 2 always get different armies

### Requirement: Result screen
The result screen SHALL show Player 1 and Player 2 armies with HQ image and name, and actions to Reroll, open the Tile Counter for this matchup, and go Back home. Reroll SHALL replace the current history entry.

#### Scenario: Reroll
- **WHEN** the user taps Reroll
- **THEN** a new pair is shown and Back does not return to the previous pair
