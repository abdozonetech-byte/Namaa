# Upgrade 04C — Stage 03 Premium Device Preview Experience

## Scope
Only Stage 03 / Website Preview was changed.

No Factory, Gemini UI, PDF, navbar, popup flow, mobile menu, Stage 01, or Stage 02 changes were made.

## What changed
- Rebuilt Stage 03 around a visual-first website preview area.
- Added a realistic desktop browser mockup with internal scrolling.
- Added a realistic phone mockup with internal scrolling.
- Moved explanatory strategy content outside the device frames into compact support cards.
- Kept the preview honest: it is a strategic preview, not a final built website.
- Added lightweight CSS animation only; no heavy chart or UI library was added.
- Preserved Arabic RTL and multilingual output.

## Files touched
- `dashboard-react/src/components/Stage03WebsiteDashboard.jsx`
- `dashboard-react/src/styles/dashboard-stage03-website-v04b.css`
- `assets/data/namaa-kb/stages/website.json`
- `assets/data/namaa-kb/manifest.json`
- `project-result.html` after React build

## QA
See `tests/namaa-04c-stage03-premium-device-preview.test.js`.
