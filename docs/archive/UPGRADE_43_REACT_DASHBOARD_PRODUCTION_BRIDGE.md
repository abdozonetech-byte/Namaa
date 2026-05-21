# Upgrade 43 — React Dashboard Production Bridge

## Scope
This upgrade connects the isolated React/Vite dashboard to the production `project-result.html` page without changing the landing, popup, or factory flow.

## What changed
- Built the React dashboard using Vite.
- Copied the production build into `assets/dashboard-react/`.
- Updated `project-result.html` to mount the React dashboard in `#namaa-react-dashboard-root`.
- Kept the legacy static dashboard markup as a hidden fallback.
- Added a safe timeout fallback: if the React dashboard does not mount, the legacy dashboard becomes visible.
- Updated the React dashboard exit URL to `index.html` so dashboard exit returns to the landing page.

## Preserved flow
Landing → Popup/Brief → Factory → React Dashboard → Exit to Landing

## What was not changed
- No Gemini content implementation.
- No PDF/export implementation.
- No Nano Banana/image generation implementation.
- No landing/popup/factory redesign.
- No final generated dashboard stage content.

## Production assets
React dashboard build output is available here:

```txt
assets/dashboard-react/
  index.html
  assets/index-*.js
  assets/index-*.css
```

`project-result.html` loads the JS/CSS from this folder.

## Fallback behavior
If the React app mounts successfully, it calls `window.NAMAA_REACT_DASHBOARD_READY()` and the legacy dashboard stays hidden.

If React fails to mount after a short delay, the page reveals the legacy static dashboard and logs a warning in the browser console.
