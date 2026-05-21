# Upgrade 02C-6 — Test Region/City Flow with Real Examples

## Goal

Validate that the Region → City knowledge layer added in upgrades 02C-1 to 02C-5 is working before expanding the database or improving the Stage 01 UI.

## Scope

This pass does not change dashboard, factory, navbar, mobile menu, Gemini UI, PDF, or visual layout. It adds a focused QA script and a generated QA report only.

## What was tested

1. Morocco regional structure
   - 12 regions exist in the offline KB.
   - The manifest exposes `geo.regions` and `geo.cities`.
   - Each region has a regional CRI-related source path.

2. Cities database
   - At least 90 city records exist.
   - Every city points to a valid region.
   - Every city has multilingual names, opportunity/risk fields, nearest hub, project tags, and source IDs.
   - Key test cities exist: Oujda, Agadir, Fès, Marrakech, Dakhla, Béni Mellal, Nador, and Tanger.

3. Popup wiring assumptions
   - The popup still contains the Region → City helper functions.
   - The national Morocco choice skips city selection in the saved payload.
   - `regionLabel`, `cityLabel`, and `marketLabel` are saved for Stage 01 use.

4. Stage 01 fallback behavior
   - Arabic beauty clinic in Oujda produces location-aware cards.
   - French cleaning service in Agadir produces location-aware cards.
   - English national/online e-commerce project produces a national scope card.

## Files added

- `tests/namaa-02c6-region-city-stage01.test.js`
- `docs/qa/upgrade-02c6-region-city-stage01-report.json`
- `docs/UPGRADE_02C6_REGION_CITY_FLOW_REAL_EXAMPLES_QA.md`

## How to run

From the project root:

```bash
node tests/namaa-02c6-region-city-stage01.test.js
```

Expected result: the script prints a JSON report with `passed: true`.

## Result

The test passed successfully. The current Region → City → Stage 01 connection is ready for the next improvement step.

## Next recommended upgrade

`Upgrade 02C-7 — Expand Morocco Cities Coverage + Unknown City Fallback`

This should expand coverage beyond the current first broad database and make unknown/manual city entries use the selected region plus nearest hub logic instead of losing local context.
