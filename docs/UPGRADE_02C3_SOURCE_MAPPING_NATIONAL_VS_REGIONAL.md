# Upgrade 02C-3 — Source Mapping: National vs Regional

## Scope
This upgrade adds a source-aware decision layer for Stage 01 Project Concept. It does not change the UI, popup, dashboard, factory, Gemini UI, PDF, navbar, or visual layout.

## Added
- `assets/data/namaa-kb/sources/stage-01-national-regional-source-map.json`
- 12 regional CRI source entries inside `stage-01-source-registry.json`
- Regional source inheritance inside `morocco-regions.json`
- City-level source scope and regional CRI inheritance inside `morocco-cities.json`
- Stage 01 source mapping policy inside `stages/concept.json`
- Manifest version `1.5.0` with `sourceMaps.conceptNationalRegional`

## Purpose
Namaa can now separate important Stage 01 claims into four scopes:
1. National support / institutions
2. Regional verification through the selected CRI
3. City-level directional signals
4. Category-specific source paths

## Safety and Quality Rules
- No exact funding amounts, deadlines, eligibility, legal/tax, or authorization claims without live verification.
- City and region intelligence remains directional, not a guarantee of success.
- Client-facing cards should show short source names and cautious wording.

## Technical Integration
- `assets/js/namaa-knowledge-base.js` now loads `manifest.sourceMaps` and passes the national/regional source map into concept context packs.
- `netlify/functions/gemini-stage.js` now passes a compact national/regional source map to Gemini when Stage 01 is generated.
