# Upgrade 02C-4 — Popup Region → City Flow

## Scope
Adjusted only the Namaa project popup / project builder location flow. No dashboard, factory, navbar, Gemini UI, PDF, or visual layout outside the popup was changed.

## What changed
- Replaced the old city/market selection logic with a Morocco region-first flow.
- The popup now asks for the starting region first.
- If the user selects **All Morocco / national or online project**, the popup skips city selection and goes directly to language.
- If the user selects a Moroccan region, the next step lists the cities belonging to that region.
- Added an **Other city in this region** option for cities not yet listed.
- Saved new fields to localStorage and project brief payload:
  - `region`
  - `regionLabel`
  - `city`
  - `cityLabel`
  - `marketLabel`

## Data source
The flow uses the existing offline KB files:
- `assets/data/namaa-kb/geo/morocco-regions.json`
- `assets/data/namaa-kb/geo/morocco-cities.json`

## Intent
This prepares Stage 01 to understand the project through national, regional, and local context without forcing all projects into only Casablanca/Rabat/Marrakech/Tanger.
