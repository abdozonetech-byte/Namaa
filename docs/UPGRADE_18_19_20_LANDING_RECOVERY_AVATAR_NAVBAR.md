# Upgrade 18/19/20 — Landing Recovery + Navbar Fix + Avatar Logo Replacement

## Scope
This focused pass stabilizes the landing page after the latest UI/UX upgrades:
- Upgrade 18: Landing header / navbar recovery
- Upgrade 19: Hero section layout recovery
- Upgrade 20: Replace single-letter logo marks with the official Namaa avatar where relevant

## Changes
- Added `assets/css/namaa-landing-recovery.css` as a final lightweight override layer.
- Restored a full-width, balanced, premium navbar layout.
- Reorganized the hero section into a stable two-column desktop layout with a mobile-safe stacked version.
- Reduced hero title compression and fixed first-section layout breakage.
- Improved avatar visual sizing and service-chip placement.
- Replaced the React Dashboard sidebar single-letter mark with the official Namaa 3D avatar image.
- Added dashboard logo avatar CSS safeguards.

## Rules preserved
- No Gemini changes.
- No PDF changes.
- No generated stage content.
- Landing → Popup/Brief → Factory → Dashboard flow preserved.
- Arabic/RTL and FR/EN LTR rules preserved.
- Performance-first: CSS-only recovery; no new heavy library.
