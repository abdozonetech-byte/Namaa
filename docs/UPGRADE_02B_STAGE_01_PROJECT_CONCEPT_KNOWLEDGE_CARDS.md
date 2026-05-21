# Upgrade 02B — Stage 01 Project Concept Knowledge Cards

## Scope
This upgrade adds the first real data layer for **Stage 01 — Project Concept**.
It does not change dashboard, factory, mobile, navbar, Gemini UI, PDF, or visual layout.

## What changed
- Expanded `assets/data/namaa-kb/stages/concept.json` into a structured Stage 01 knowledge module.
- Added source-aware knowledge cards for:
  - concept clarity
  - first audience
  - Morocco market signal
  - support opportunity
  - regional/local pathway
  - legal/name readiness
  - digital readiness
  - risk control
- Added category profiles for common Namaa project types:
  - medical/beauty
  - cleaning service
  - real estate
  - restaurant/food
  - e-commerce
  - agency/service
  - education/training
  - agriculture
  - industry/innovation
- Added city signals for Casablanca, Rabat, Marrakech, Tanger, and Morocco-wide projects.
- Updated `assets/js/namaa-knowledge-base.js` so the offline fallback can select the most relevant Stage 01 cards from the user brief.
- Updated `netlify/functions/gemini-stage.js` so Gemini receives the compact Stage 01 knowledge cards and source rules as context.
- Updated KB manifest to version `1.2.0`.

## Source policy
Important claims related to support, funding, eligibility, legal paths, statistics, or regional procedures must stay connected to source IDs from the Stage 01 Source Registry. Exact amounts, deadlines, and eligibility must be live-verified before being shown to a client.

## QA
- JSON files validated.
- JavaScript syntax checked.
- Netlify function syntax checked.
