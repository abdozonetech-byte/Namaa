# Upgrade 02C-2 — Cities Database by Region

## Scope
Added a broad Morocco city intelligence layer for Stage 01 Project Concept, grouped by the 12 Moroccan regions. No popup UI, dashboard, factory, mobile, navbar, PDF, Gemini UI, or visual layout was changed.

## Files added
- `assets/data/namaa-kb/geo/morocco-cities.json`

## Files updated
- `assets/data/namaa-kb/manifest.json` → version 1.4.0
- `assets/data/namaa-kb/stages/concept.json` → version 1.4.0
- `assets/js/namaa-knowledge-base.js`
- `netlify/functions/gemini-stage.js`

## What the city layer contains
- Region grouping for popup planning
- Main cities, provincial/prefectural seats, and important economic/tourism/local-service towns
- Multilingual city names
- Province/prefecture
- City role
- Nearest economic hub
- Opportunity level and risk level
- Best-fit project tags
- Careful project tags
- Short local market signals
- Source IDs and fresh-check policy

## Source policy
The city layer is directional. It must not be used to claim exact population, exact competition levels, funding eligibility, deadlines, or legal requirements without fresh verification. It is grounded in Morocco administrative/region logic and references HCP/CRI-related source IDs already curated in Stage 01 Source Registry.

## Next step
Upgrade 02C-3 — Source Mapping: National vs Regional.
