# Upgrade Fix 03 — Force Stage 01 Default After Factory

## Scope
Factory React entry logic and Dashboard React stage-state bridge only.

## Problem
After a project was generated, stale localStorage could reopen the Dashboard on `overview` or `creative` instead of Stage 01. This made the user think the new Stage 01 data was missing, even when the React Dashboard was loading correctly.

## Fix
- Factory completion now sets `namaa_react_dashboard_active_stage = concept`.
- Factory dashboard entry links now prepare Stage 01 before navigating to `project-result.html`.
- A one-time session flag `namaa_dashboard_open_stage01_once` tells the Dashboard to open Stage 01 on first entry from Factory.
- Dashboard stage bridge consumes this flag and ignores stale `overview`/`creative` values when validating Stage 01.
- Factory result state now stores the full brief fields more safely and includes `dashboardDefaultStage: concept`.
- Rebuilt Factory React and Dashboard React assets and updated HTML bridge references.

## Not touched
No Stage 01 content/design changes, no Gemini UI, no PDF, no navbar, no popup flow, and no mobile menu changes.

## Verification
`tests/namaa-fix03-force-stage01-after-factory.test.js` passed and verifies:
- Factory sets the Dashboard active stage to `concept`.
- Factory links call the Stage 01 preparation function.
- Dashboard consumes the one-time Stage 01 flag.
- New factory/dashboard production JS assets exist and are referenced by HTML.
