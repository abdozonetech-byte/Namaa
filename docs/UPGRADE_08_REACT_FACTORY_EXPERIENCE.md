# Upgrade 8 — React Factory Experience

Status: Done

## Scope
Converted the Factory page from the previous static/legacy factory experience into a lightweight React/Vite Factory island while preserving the existing Namaa flow:

Landing → Popup/Brief → Factory → Dashboard

## What changed
- Added a new isolated `factory-react/` app.
- Built the React Factory into `assets/factory-react/`.
- Updated `factory.html` to mount the React Factory bundle.
- Kept the selected global language synchronized through `namaa_lang` and related aliases.
- Added a premium Factory command center with:
  - project DNA card,
  - animated Namaa 3D avatar,
  - step-by-step progress,
  - stage lighting states,
  - multilingual status/messages,
  - CTA unlocked at 100%.
- Preserved localStorage result-state keys so the React Dashboard can continue reading the generated project state.

## Rules preserved
- No Gemini implementation added.
- No PDF feature added.
- No final stage content added.
- Dashboard remains untouched except for reading the same result state.
- Performance remains lightweight: React + Motion only inside the Factory island.
