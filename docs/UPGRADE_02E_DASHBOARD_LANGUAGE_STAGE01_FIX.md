# Upgrade 02E — Dashboard Language + Stage 01 Real View Fix

## Scope
Only the React dashboard display layer was adjusted. The upgrade does not touch Factory, Gemini, PDF, navbar, popup flow, or mobile menu.

## Problems found after reviewing the project
- `project-result.html` referenced stale dashboard build asset filenames, so the dashboard could fall back to older/legacy output or fail to load the latest React build.
- The React dashboard language was reading global site language before the selected project output language, which caused Arabic projects to display English/French interface text.
- The dashboard defaulted to the generic Overview screen, so the user did not immediately see the Stage 01 Project Concept data.
- Stage 01 cards were connected but still needed a stronger display treatment for real concise output.

## Fixes
- Rebuilt the React dashboard and updated `project-result.html` to reference the current generated JS/CSS files.
- Updated project language normalization to prioritize `brief.outputLang`, `brief.language`, `result.rawLanguage`, and `namaa_project_language`.
- Added new-project signature logic so a newly generated project opens directly on Stage 01 / Concept.
- Improved Stage 01 real card content and styling:
  - Core concept
  - Local fit / market signal
  - Audience
  - Immediate actions
  - Source basis
- Added RTL/Arabic typography and layout polish for the Stage 01 cards.

## QA
- React dashboard production build completed successfully.
- `project-result.html` now references existing dashboard assets.
- Missing asset check passed.
- Existing knowledge-base and Netlify function syntax checks passed.
