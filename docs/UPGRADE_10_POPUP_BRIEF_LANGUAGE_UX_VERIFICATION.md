# Upgrade 10 — Popup Brief Language & UX Verification

## Goal
Make the project brief popup fully respect the selected global language and direction before sending the user to the Factory.

## What changed
- The popup now sets its own `lang` and `dir` attributes every time it opens/renders.
- Arabic uses RTL in the popup panel, questions, inputs, options, and footer controls.
- French and English use LTR.
- The option cards are now localized for:
  - Project stage
  - Project category
  - Subcategory/branch
  - Niche/details
  - Market/city
  - Output language
- The saved brief labels are saved in the selected language.
- Arabic copy avoids mixed French/English UI wording where possible.
- The city placeholder is localized.
- The popup still keeps one question per step with Back / Next / Start Factory controls.

## Preserved
- Landing → Popup/Brief → Factory → Dashboard flow.
- No Gemini stage content.
- No PDF/export changes.
- No dashboard content changes.
- No heavy libraries added.
