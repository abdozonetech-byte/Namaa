# Upgrade 46 — Saved Project Return Popup

## Goal
Replace the old hero resume card with a small premium return popup that appears only when the user exits the dashboard and returns to the landing page.

## Behavior
- The dashboard exit sets `sessionStorage.namaa_show_saved_project_prompt = "1"`.
- The landing page consumes that flag once and shows the popup only if a saved project result exists.
- A normal landing page reload does not show the popup again.
- “Open dashboard” goes directly to `project-result.html`.
- “New project” clears the previous Namaa project/local dashboard state and opens the project brief popup from step 1.

## Files changed
- `assets/js/namaa.js`
- `assets/css/namaa.css`
- `project-result.html`
- `dashboard-react/src/components/Topbar.jsx`
- `dashboard-react/src/components/Sidebar.jsx`

## Notes
- No Gemini changes.
- No PDF changes.
- No dashboard content changes.
- Uses the existing GSAP foundation if loaded, with a reduced-motion fallback.
