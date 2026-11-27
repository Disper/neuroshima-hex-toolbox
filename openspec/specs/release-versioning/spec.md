# release-versioning Specification

## Purpose
App version display and release notes in the footer, and the rule for updating them on every push.

## Requirements

### Requirement: Version display
The footer SHALL show the version as `APP_VERSION-APP_VERSION_DATE` from `src/version.ts`, with an author credit linking to the author's site.

#### Scenario: Footer version
- **WHEN** the app is opened
- **THEN** the footer shows the current version and date

### Requirement: Release notes popover
Tapping the version (or hovering on hover-capable devices) SHALL open a popover with the latest 7 release notes from `src/releaseNotes.ts`, each with version, date and a summary in the current locale. Clicking outside or pressing Escape SHALL close it.

#### Scenario: Polish summary
- **WHEN** the locale is Polish and the popover is open
- **THEN** each entry shows `summaryPl`

### Requirement: Version bump on push
`VERSION` (semver) SHALL be the source of truth. Every version bump (via `/disp:finalize`, or a push outside the disp flow) SHALL write the new version (patch by default, minor/major only on request) to `VERSION` and `APP_VERSION`, set `APP_VERSION_DATE` to the bump date, prepend a bilingual release note entry keeping at most 7 entries, and tag the commit `vX.Y.Z`.

#### Scenario: Patch push
- **WHEN** a change is finalized at version 1.7.3 without a bump override
- **THEN** the version becomes 1.7.4 in `VERSION` and `src/version.ts`, a new release note is at the top of the list, and `v1.7.4` is tagged
