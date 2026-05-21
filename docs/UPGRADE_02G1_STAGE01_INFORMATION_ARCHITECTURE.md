# Upgrade 02G-1 — Stage 01 Information Architecture

Scope: Stage 01 / Project Concept dashboard information architecture only.

## Goal
Make Stage 01 behave like a client-facing mini project intelligence dashboard instead of scattered cards or internal placeholders.

## What changed
- Added `informationArchitecture` to `assets/data/namaa-kb/stages/concept.json`.
- Updated the Stage 01 blueprint to seven client-facing sections:
  1. Project Snapshot
  2. Local Context
  3. Project Opportunity
  4. Audience & Positioning
  5. Risks & Validation
  6. First Smart Actions
  7. Sources Used
- Reworked `dashboard-react/src/data/conceptOutput.js` so each section has a clear data contract.
- Reworked `StageSlotCard.jsx` rendering for Stage 01 sections.
- Added `dashboard-stage01-information-architecture-v02g1.css` for a cleaner section grid.

## Client-facing rule
Sources should be visible as readable names and roles. Internal IDs, fallback mode, raw tags, registry names, and technical labels must not appear to the client.

## Not touched
Factory, Gemini, PDF, navbar, popup flow, mobile menu, and other stages.
