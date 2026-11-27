# localization Specification

## Purpose
English and Polish UI and game-content translations.

## Requirements

### Requirement: Locale selection
The app SHALL support `en` and `pl`. The initial locale SHALL be the value stored under `nh-toolbox-locale` in localStorage, otherwise `pl` when the browser language is Polish, otherwise `en`. Changing locale via the header EN/PL switcher SHALL persist it and set `<html lang>`.

#### Scenario: Polish browser first visit
- **WHEN** a user with browser language `pl-PL` opens the app for the first time
- **THEN** the UI is in Polish

### Requirement: UI strings
UI text SHALL come from keyed tables in `src/i18n/ui.ts` with `{param}` interpolation; a key missing in Polish SHALL fall back to English, then to the key itself. The document title SHALL be localized.

#### Scenario: Missing translation
- **WHEN** a key has no Polish entry
- **THEN** the English text is shown

### Requirement: Game content names
In Polish, army names, descriptions and HQ abilities SHALL use the official Polish texts when available; tile names SHALL use per-tile overrides, then an English-to-Polish name lookup; `HQ` SHALL display as `Sztab`. English uses the source data unchanged.

#### Scenario: Tile override
- **WHEN** the locale is Polish and a tile has an override (e.g. `moloch-mother`)
- **THEN** the override name ("Matka") is shown
