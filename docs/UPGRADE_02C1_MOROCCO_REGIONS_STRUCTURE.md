# Upgrade 02C-1 — Morocco Regions Structure

## Scope
This upgrade adds a Morocco-wide regional intelligence layer for Stage 01 Project Concept.
It does **not** modify the popup UI yet and does **not** modify dashboard, factory, mobile, navbar, Gemini UI, PDF, or visual layout.

## Added
- `assets/data/namaa-kb/geo/morocco-regions.json`
  - 12 official Morocco regions
  - main cities per region
  - multilingual region names and profiles (AR/FR/EN)
  - best-fit project tags
  - careful project tags
  - regional opportunity and risk signals
  - national support layer
  - source policy for regional claims

## Updated
- `assets/data/namaa-kb/manifest.json`
  - version bumped to `1.3.0`
  - added `geo.regions`
  - added Stage 01 regional intelligence rule

- `assets/data/namaa-kb/sources/stage-01-source-registry.json`
  - version bumped to `1.1.0`
  - added `micepp_cri_regions_map`
  - added national vs regional source policy

- `assets/data/namaa-kb/stages/concept.json`
  - version bumped to `1.3.0`
  - added region-related context keys
  - added regional intelligence use policy

- `assets/js/namaa-knowledge-base.js`
  - loads `manifest.geo`
  - caches geo data
  - detects selected region from brief text/region/city
  - exposes selected regional context inside Stage 01 context packs

- `netlify/functions/gemini-stage.js`
  - loads geo files server-side
  - passes compact regional intelligence to Gemini for Stage 01

## Source principles
Regional signals must stay directional, not absolute.
Namaa should say:
- strong fit
- promising but needs validation
- careful / test first
- better as national or online market

Namaa should not say:
- this project cannot succeed here
- funding is guaranteed
- eligibility is confirmed
- exact amounts/deadlines without fresh verification

## Next upgrade
Upgrade 02C-2 — Cities Database by Region.
This will add detailed city-level intelligence under each region and prepare the popup Region → City flow.
