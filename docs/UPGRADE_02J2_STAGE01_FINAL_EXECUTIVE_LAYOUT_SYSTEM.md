# Upgrade 02J-2 — Stage 01 Final Executive Layout System

This upgrade implements the locked Stage 01 visual direction as a dedicated React layout.

## Scope
- Stage 01 / Project Concept dashboard only.
- No Factory, Gemini UI, PDF, navbar, popup flow, mobile menu, or other stages changed.

## What changed
- Added `Stage01ExecutiveDashboard.jsx`.
- Stage 01 now renders as a client-facing executive dashboard instead of scattered slot cards.
- Layout: top decision band, compact metric strip, two-column grid, compact sources footer.
- Added `dashboard-stage01-final-layout-v02j2.css`.
- Updated `StageView.jsx` so only the concept stage uses the new system.
- Preserved existing `buildConceptOutput()` data model.

## Design rules
- Evidence and decision are separated.
- Charts are microcharts only.
- Sources stay compact and appear only where useful.
- Arabic RTL remains the primary layout requirement.
- No internal system labels are shown to clients.
