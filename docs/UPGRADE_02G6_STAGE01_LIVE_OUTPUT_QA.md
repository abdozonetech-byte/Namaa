# Upgrade 02G-6 — Stage 01 Live Output QA with Real Projects

## Scope

This upgrade validates the Stage 01 / Project Concept client-facing dashboard output after the information architecture, source attribution, content cleanup, premium layout, and live data playbook expansion upgrades.

No visual layout, navbar, popup flow, Factory, Gemini UI, PDF, or other stages were changed.

## What was added

- `tests/namaa-02g6-stage01-live-output-qa.test.js`
- `docs/qa/upgrade-02g6-stage01-live-output-report.json`

## What the QA validates

The test loads the real Stage 01 output builder and validates client-facing outputs for seven real project scenarios:

1. Arabic digital marketing agency in Casablanca
2. Arabic beauty clinic in Oujda
3. French cleaning service in Agadir
4. French restaurant in Fès
5. English Morocco-wide e-commerce project
6. English training center in Rabat
7. Arabic real estate project in Tanger

For each scenario, the QA checks that:

- Critical dashboard sections are not empty.
- The output includes location/category-specific signals.
- Client-facing sources are visible with name, role, and trust label.
- Each main Stage 01 section has evidence/source support.
- Internal implementation language is not exposed to the client.
- Arabic, French, and English outputs contain the correct language direction/content signals.

## Result

The QA passed successfully: 7/7 cases.

## Notes

This QA confirms that Stage 01 now has a stronger client-facing data flow. Future improvements should continue by testing the dashboard visually in the browser and expanding the city/category playbooks over time.
