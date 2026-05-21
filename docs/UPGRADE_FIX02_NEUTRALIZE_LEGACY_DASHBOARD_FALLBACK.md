# Upgrade Fix 02 — Neutralize Legacy Dashboard Fallback

## Scope
Only `project-result.html` was changed.

## Problem
After React failed or loaded slowly, `project-result.html` could reveal the old full legacy dashboard. That legacy dashboard contained outdated Overview/Creative screens, English labels, and separate stage navigation, which made the dashboard look unstable and inconsistent with the new React Stage 01 system.

## Fix
- Removed the full legacy dashboard HTML from `project-result.html`.
- Removed the legacy dashboard hydration/navigation script.
- Kept only a lightweight error fallback card with a reload button.
- Kept the verified React Dashboard bridge from Fix 01.
- React is now the only real dashboard renderer.

## Not touched
Factory, Gemini UI, PDF, navbar, popup flow, mobile menu, Stage 01 data, and dashboard React design were not changed.

## Verification
`tests/namaa-fix02-neutralize-legacy-dashboard.test.js` verifies that:
- React assets are still correctly referenced and present.
- The old fallback shell is removed.
- Old Overview/Creative fallback text is removed.
- The legacy hydration script is removed.
- The lightweight fallback card remains available only for true load failure.
