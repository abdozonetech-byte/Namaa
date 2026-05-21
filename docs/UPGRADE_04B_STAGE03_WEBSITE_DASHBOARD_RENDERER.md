# Upgrade 04B — Stage 03 Website Preview Dashboard Renderer

## Scope
This upgrade implements the first client-facing React Dashboard renderer for Stage 03 / Website Preview.

## Changed
- Added `dashboard-react/src/data/websiteOutput.js` to map `website.json` category profiles into client-facing website output.
- Added `dashboard-react/src/components/Stage03WebsiteDashboard.jsx`.
- Added `dashboard-react/src/styles/dashboard-stage03-website-v04b.css`.
- Updated `dashboard-react/src/stages/StageView.jsx` so only the `website` stage uses the new renderer.
- Updated `dashboard-react/src/App.jsx` to import the new Stage 03 CSS layer.
- Updated `assets/data/namaa-kb/stages/website.json` to version `1.2.0` with renderer metadata.
- Updated `assets/data/namaa-kb/manifest.json` to version `3.9.0`.
- Rebuilt React Dashboard production assets and updated `project-result.html` references.

## Output
Stage 03 now renders:
- Website snapshot and recommended type
- Signal strip: clarity, trust, conversion, mobile
- Desktop and mobile preview mockups
- Page architecture flow
- Trust and conversion path
- SEO basis
- What to avoid

## Not changed
- Stage 01
- Stage 02
- Factory
- Gemini UI
- PDF
- Navbar
- Popup flow
- Mobile menu
