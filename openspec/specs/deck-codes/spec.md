# deck-codes Specification

## Purpose
Shareable deck codes that let several devices produce the same shuffled deck, plus the setup screen where a code is created or entered.

## Requirements

### Requirement: Code alphabet and seed
Standard deck codes SHALL be 6 characters from the unambiguous 32-character alphabet `23456789ABCDEFGHJKMNPQRSTUVWXYZ_` and SHALL encode a 32-bit seed (base 32). Decoding SHALL be case-insensitive, SHALL use only the first 6 characters, and SHALL reject characters outside the alphabet.

#### Scenario: Round trip
- **WHEN** a seed is encoded to a code and decoded again
- **THEN** the same seed is returned

#### Scenario: Invalid character
- **WHEN** a code contains `0`, `O`, `1`, `I` or `L` in the seed part
- **THEN** decoding fails

### Requirement: Deterministic shuffle
The deck SHALL be shuffled with a Fisher–Yates shuffle driven by the Mulberry32 PRNG seeded from the deck code, so the same army and code always yield the same order.

#### Scenario: Two devices, same code
- **WHEN** two players open the same army with the same code
- **THEN** both see the same tile order

### Requirement: Iron Gang 7-character codes
Iron Gang deck codes SHALL be 7 characters: a 6-character seed followed by a Hook-mode digit. `0` means no Hook in the deck; `1`–`9` mean Hook replaces one Mountain, Boss, Officer, Order, Biker, Doubled Move, Fanatic, Ranged Net Fighter or Lumberjack respectively. A generated code SHALL pick the Hook digit randomly with weights (Officer, Order and Biker weight 2; all others weight 1).

#### Scenario: Parse errors
- **WHEN** an Iron Gang code has the wrong length, an invalid seed, or an unknown 7th character
- **THEN** a specific localized error is shown (wrong length / invalid seed / invalid suffix)

### Requirement: Deck setup screen
The setup screen SHALL offer two modes: "New deck" (shows a generated code with Regenerate and Copy actions) and "Join" (enter a code from another player). Join input SHALL be upper-cased, filtered to allowed characters, and limited to the code length. Starting SHALL validate length and seed before opening the draw screen.

#### Scenario: Copy code
- **WHEN** the user taps Copy
- **THEN** the code is written to the clipboard and the button shows "Copied" for 2 seconds

#### Scenario: Choosing Join focuses the input
- **WHEN** the user selects "Enter a Code" (including re-selecting it)
- **THEN** focus moves into the code input, which shows an amber border while focused

#### Scenario: Join with short code
- **WHEN** the user taps Start in Join mode with fewer characters than required
- **THEN** a length error is shown and the input is focused
