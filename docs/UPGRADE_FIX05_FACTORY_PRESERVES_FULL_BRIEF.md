# Upgrade Fix 05 — Factory Preserves Full Brief

## Scope
This fix stabilizes the Factory → Dashboard handoff only. It does not change Stage 01 content/design, Gemini UI, PDF, navbar, popup flow, or mobile menu.

## Problem
The Factory handoff was still capable of compressing the project brief into a small object (`projectName`, `category`, `market`, `city`, `language`, `idea`). In the React Factory utility there was also a duplicate `city` property in `normalizeForDashboard()`, which could overwrite the display market label with a raw city key/code.

This made Dashboard state fragile because Stage 01 needs the full builder payload: region, region label, city, city label, market label, subcategory, niche, output language, and schema metadata.

## Fix
- Legacy `assets/js/namaa-factory.js` now reads and preserves the canonical `namaa_project_brief` schema.
- Factory completion stores `brief: fullBrief`, `result: normalizedResult`, and `dashboardDefaultStage: concept` in `namaa_project_result_state`.
- React Factory `normalizeForDashboard()` now separates raw fields (`city`, `region`) from display fields (`marketDisplay`, `marketLabel`, `cityLabel`, `regionLabel`) and no longer overwrites `city`.
- Factory entry to Dashboard still forces Stage 01 as the default validation view.

## Expected Result
When a user chooses a project such as Digital Marketing Agency in Casablanca, the Dashboard receives the full location/category/language context needed by Stage 01.
