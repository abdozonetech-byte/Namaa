# Upgrade 02H Distance Embed Verification Fix

This focused fix verifies and corrects the popup city-distance feature.

## Problem
The geo JSON files already contained `distanceFromRegionalHub`, but the popup was using a reduced hardcoded `MOROCCO_GEO` object inside `assets/js/namaa.js` that did not include the distance metadata. As a result, city cards did not show the expected kilometer labels.

## Fix
- Rebuilt the embedded `MOROCCO_GEO` object in `assets/js/namaa.js` from the latest `morocco-regions.json` and `morocco-cities.json`.
- Kept all 92 city entries with `distanceFromRegionalHub.approxRoadKm` and multilingual hub names.
- Preserved existing popup flow and design.
- Added QA test: `tests/namaa-02h-distance-embed-verified.test.js`.

## Verified labels
- Arabic: `تقريباً X كم من ...`
- French: `env. X km de ...`
- English: `approx. X km from ...`

## Scope not touched
Dashboard, Factory, Gemini UI, PDF, navbar, and Stage outputs were not changed.
