# Upgrade 02G-3 — Stage 01 Client-Facing Content Cleanup

## Scope
This upgrade focuses only on Stage 01 / Project Concept dashboard content cleanup.
It does not change Factory, Gemini UI, PDF, navbar, popup flow, mobile menu, or other stages.

## Goal
Make Stage 01 readable as a client-facing mini intelligence dashboard, not an internal system/debug view.

## What changed
- Added `clientFacingContentPolicy` to `assets/data/namaa-kb/stages/concept.json`.
- Updated KB manifest to version `1.9.0`.
- Added sanitization in `dashboard-react/src/data/conceptOutput.js` so visible Stage 01 copy avoids internal wording such as fallback, KB, registry, source IDs, raw data, or manifest.
- Cleaned visible source cards so the user sees readable source names, client roles, trust labels, and safe source insights.
- Replaced generic/internal tag badges with client-facing badges such as custom insight, organized sources, and client-ready reading.
- Kept source attribution visible, but without exposing raw technical source identifiers.
- Rebuilt React Dashboard assets and updated `project-result.html` to the new build.

## Client-facing rule
Important market, institutional, legal, support, or digital claims should remain source-supported. Exact numbers, support amounts, eligibility, or deadlines must be verified live before being presented as final.

## Validation
- React dashboard production build completed successfully.
- `project-result.html` points to the new dashboard JS asset.
- JSON files remain valid.
