# Upgrade 02G-2 — Stage 01 Source Attribution System

Scope: Stage 01 / Project Concept dashboard only.

## What changed

- Added a source attribution system to `assets/data/namaa-kb/stages/concept.json`.
- Added section-level source mapping for Project Snapshot, Local Context, Project Opportunity, Audience & Positioning, Risks & Validation, and First Smart Actions.
- Updated `dashboard-react/src/data/conceptOutput.js` so each client-facing Stage 01 section receives compact evidence/source cards from the real Stage 01 source registry.
- Updated `StageSlotCard.jsx` to show source strips inside relevant sections instead of only showing a generic final source list.
- Expanded the final Sources Used section with readable source names, client-facing roles, trust labels, and safe source insight text.
- Added focused CSS for compact source chips and RTL-safe Arabic display.

## Client-facing rule

The dashboard can show source names and roles, but must not expose source IDs, fallback mode, internal KB registry names, raw file names, or unverified exact amounts/deadlines/eligibility.

## Not touched

Factory, Gemini UI, PDF, navbar, popup flow, mobile menu, and other stages were not changed.
