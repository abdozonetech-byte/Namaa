# Upgrade 02G-5 — Stage 01 Live Data Playbook Expansion

Scope: Stage 01 / Project Concept knowledge depth only.

## What changed

- Expanded `assets/data/namaa-kb/stages/concept.json` with live insight playbooks for common project/category/region combinations.
- Added client-facing playbooks for:
  - Digital marketing/service agency in Casablanca-Settat and Rabat-Salé-Kénitra
  - Medical/beauty project in Oriental/Oujda
  - Cleaning service in Souss-Massa/Agadir
  - Restaurant/food projects in Marrakech-Safi and Fès-Meknès
  - Morocco-wide e-commerce
  - Training/education projects in Rabat-Salé-Kénitra and Fès-Meknès
  - Real estate in Tanger-Tétouan-Al Hoceïma and Casablanca-Settat
- Added source references for regional opportunity context where missing.
- Updated Stage 01 source registry to version 1.3.0.
- Updated dashboard source role labels for the new references.

## Rules preserved

- No exact population, funding amount, deadline or eligibility is shown without fresh verification.
- Sources appear as client-facing names and roles, not internal IDs.
- This upgrade does not change Factory, Gemini UI, PDF, navbar, popup flow, mobile menu, or other stages.

## QA

- JSON files validated.
- React dashboard built successfully.
- Stage 01 playbooks checked for common scenarios.
