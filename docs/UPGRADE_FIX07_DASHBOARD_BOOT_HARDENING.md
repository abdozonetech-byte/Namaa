# Upgrade Fix 07 — Dashboard Boot Hardening

## Scope
Focused only on `project-result.html` and React Dashboard boot stability.

No Factory, Gemini UI, PDF, navbar, popup flow, mobile menu, or Stage 01 data/output logic was changed.

## Problem
After the cleanup pass, the dashboard could show a black screen or the lightweight fallback card:

> Namaa dashboard could not load.

The root cause was the dashboard boot bridge being too fragile. The page could hide the loader or show fallback without reliably confirming that the React dashboard had committed real DOM content. If the bundle failed, mounted too slowly, or a React render issue happened, the user would see a blank/fallback screen instead of a stable dashboard surface.

## Fix
- Added a React `DashboardErrorBoundary` so component errors render inside the React root instead of leaving a blank page.
- Moved the dashboard-ready signal to after the committed `.nd-app` DOM exists.
- Added `data-namaa-react-committed="true"` as a reliable health marker.
- Added a module script `onerror` handler in `project-result.html`.
- Updated the bridge to check for actual React content (`.nd-app` or `.nd-error-boundary`) before declaring success.
- Extended fallback timeout to reduce false fallback during slow local loads.
- Rebuilt React Dashboard production assets and updated `project-result.html` with the exact generated CSS/JS filenames.

## QA
- `tests/namaa-fix07-dashboard-boot-hardening.test.js` passed.
- Verified `project-result.html` references existing React CSS/JS bundles.
- Verified built JS includes the committed DOM marker and ErrorBoundary.
- Verified dashboard CSS includes ErrorBoundary styling.
- Verified key JS syntax checks.
