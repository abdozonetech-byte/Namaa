# Upgrade Fix 08 — Dashboard Runtime TDZ Fix

## Scope
Only React Dashboard runtime stability was touched. No Factory, Gemini UI, PDF, navbar, popup flow, mobile menu, or Stage 01 data logic was changed.

## Problem
After the dashboard boot hardening, React loaded but the dashboard component failed before rendering with:

`Cannot access 'depthSourceIds' before initialization`

In the minified browser bundle this appeared as:

`Cannot access 'he' before initialization`

## Root cause
`dashboard-react/src/data/conceptOutput.js` used `depthSourceIds` while creating `sourceCards` before `depthSourceIds` was declared. This created a temporal dead zone runtime error during Stage 01 rendering.

## Fix
Moved `sourceCards` creation after `contextFacts`, `marketFacts`, `readinessFacts`, and `depthSourceIds` are created.

## Verification
- React dashboard production build succeeded.
- Server-side render check succeeded and rendered `.nd-app`.
- `buildConceptOutput()` was tested for Arabic, French, and English scenarios.
- `project-result.html` points to the rebuilt React dashboard CSS/JS assets.
- Local asset reference check for `index.html`, `factory.html`, and `project-result.html` found no missing local assets.
- Current Stage 01, Fix 01–07, and popup distance tests passed.
