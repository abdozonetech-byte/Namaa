# Upgrade 04D — Stage 03 Website Preview QA with Real Projects

## Scope
This upgrade validates Stage 03 / Website Preview after the premium device preview renderer. It does not change the visual renderer, Factory, Gemini UI, PDF export, navbar, popup flow, mobile menu, or other stages.

## What was checked
- Stage 03 uses its dedicated Website Preview renderer.
- Desktop and mobile mockups are present.
- Signal strip, page architecture, trust/conversion path, SEO basis, and avoid list are generated.
- Output stays client-facing and avoids internal words.
- Arabic, French, and English outputs remain aligned with the selected language.
- Category/location coverage works for key Moroccan project examples.

## Real project QA cases
1. Arabic digital marketing agency in Casablanca.
2. Arabic beauty clinic in Oujda.
3. French cleaning service in Agadir.
4. French restaurant in Fès.
5. English Morocco-wide e-commerce.
6. English training center in Rabat.
7. Arabic real estate project in Tanger.

## Files changed
- `assets/data/namaa-kb/stages/website.json`
- `assets/data/namaa-kb/manifest.json`
- `tests/namaa-04d-stage03-website-real-project-qa.test.js`
- `docs/qa/upgrade-04d-stage03-website-real-project-qa-report.json`

## Result
QA passed for all seven real project scenarios.
