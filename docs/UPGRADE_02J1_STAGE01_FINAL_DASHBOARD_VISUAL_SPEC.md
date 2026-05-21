# Upgrade 02J-1 — Stage 01 Final Dashboard Visual Spec

## Goal
Lock the final UX/UI direction for Stage 01 before rebuilding the React layout.
This upgrade does **not** visually rebuild the dashboard yet. It defines the exact organization the next implementation upgrades must follow.

## Final Stage 01 direction
Stage 01 becomes an **Executive Morocco Market Study Dashboard**. It must answer quickly:

1. Is the project promising?
2. Where is it located and what is its scope?
3. What evidence supports the decision?
4. What should be validated first?
5. Which sources support important claims?

## Locked layout model

### 1. Top Decision Band
Full-width compact first-glance answer:
- project name
- field/category
- city and region
- local/regional/national/online scope
- initial decision
- fit score donut/gauge

### 2. Quick Metric Strip
Small indicators, not large charts:
- market attractiveness
- competition pressure
- legal/support readiness
- source confidence

### 3. Main Two-Column Grid
Desktop should not become a long stack too early.

Left side: **Market Evidence**
- city and region context
- market signal
- field density and competition

Right side: **Decision & Readiness**
- legal/support readiness
- initial decision
- first validation actions

### 4. Compact Sources Footer
The final source section must be compact and list only sources used by visible claims.
It must not dominate the dashboard.

## Source behavior
Inline sources appear only for:
- population/demographic facts
- official institutional context
- legal/formality/support claims
- company creation or economic indicators
- digital indicators
- competition/density estimates

Inline sources must not appear for generic advice or user-provided project details.

## Chart behavior
Charts are decision aids, not decoration:
- donut/gauge for fit or decision score
- mini bars for market signal
- pressure meter for competition
- checklist meter for legal/support readiness
- confidence meter for sources

No fake charts. If a value cannot be computed or sourced, show a text insight instead.

## Client-facing rules
The client must never see internal words such as:
- fallback
- KB
- registry
- source id
- raw data
- manifest

## Next upgrades
- 02J-2 — Stage 01 Card Component System
- 02J-3 — Executive Layout Implementation
- 02J-4 — Arabic RTL Visual Polish
- 02J-5 — Real Projects Dashboard QA

## Files changed
- `assets/data/namaa-kb/stages/concept-dashboard-visual-spec.json`
- `assets/data/namaa-kb/stages/concept.json`
- `assets/data/namaa-kb/manifest.json`
- `docs/UPGRADE_02J1_STAGE01_FINAL_DASHBOARD_VISUAL_SPEC.md`
- `tests/namaa-02j1-dashboard-visual-spec.test.js`

## Scope not touched
No React dashboard visual rebuild, no Factory, no Gemini UI, no PDF, no navbar, no popup flow, and no other stage changes.
