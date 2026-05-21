# Upgrade 02F — Stage 01 Data-to-Dashboard Mapping + Live Insight Cards

Scope: React dashboard Stage 01 only, plus the Stage 01 KB mapping contract.

What changed:
- Added `dashboardMapping` to `assets/data/namaa-kb/stages/concept.json` so every Stage 01 dashboard card maps to explicit data fields.
- Added a first live insight playbook for `agency_service` in `Casablanca-Settat`, focused on a digital marketing agency in Casablanca.
- Rebuilt `dashboard-react/src/data/conceptOutput.js` so the output is generated from KB files: concept stage data, categories, Morocco cities, Morocco regions, and source registry.
- Updated the Stage 01 cards to show real content instead of generic placeholders: project opportunity, local market fit, audience/positioning, actions/risks/sources.
- Avoided reopening stale Overview from localStorage so the user can validate Stage 01 first.
- Added focused CSS for dense, premium, readable Stage 01 live insight cards.

No changes were made to Factory, Gemini, PDF, navbar, popup flow, or mobile menu.

Important policy:
- Stage 01 can show directional insights from offline/curated sources.
- Exact numbers, funding amounts, eligibility, deadlines, and legal claims remain marked for live verification.
