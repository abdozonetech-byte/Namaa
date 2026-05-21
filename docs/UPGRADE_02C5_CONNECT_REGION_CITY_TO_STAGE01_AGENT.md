# Upgrade 02C-5 — Connect Region/City Data to Stage 01 Agent

## Scope
Connected the popup region/city data layer to the Stage 01 Project Concept agent without changing the dashboard, factory, navbar, mobile menu, PDF, or visual layout.

## What changed
- Stage 01 offline fallback now reads `region`, `regionLabel`, `city`, `cityLabel`, and `marketLabel` from the saved project brief.
- The knowledge-base engine now builds location-aware cards when region/city context exists.
- Location cards include local fit, regional opportunity, national scope, and source basis when relevant.
- The Gemini Netlify function now receives compact selected region/city intelligence and clearer Stage 01 prompt rules.
- `concept.json` now includes `locationAgentRules`.
- KB manifest updated to version `1.6.0`.

## Output behavior
For a selected city, Stage 01 should prioritize:
1. City profile
2. Region profile and regional CRI verification path
3. Project category profile
4. National support layer
5. Source policy and fresh-check rules

## Guardrails
- No absolute claims that a project will or will not succeed in a city.
- No exact funding, eligibility, population, deadline, or competition claim without live verification.
- Local/city data remains a directional business signal.
