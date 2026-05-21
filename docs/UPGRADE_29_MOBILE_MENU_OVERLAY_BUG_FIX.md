# Upgrade 29 — Mobile Menu Overlay Bug Fix

## Goal
Fix the mobile navigation state where the page becomes blurred but the actual mobile menu panel does not appear.

## Changes
- Added a dedicated controlled mobile menu backdrop instead of relying on conflicting body pseudo-overlays.
- Forced `#navMenu` to appear above the backdrop with a stable high z-index.
- Added JS normalization so legacy menu handlers and the QA overlay coordinator stay synchronized.
- Improved open/close behavior for tap outside, Escape, links, language change, resize, and orientation change.
- Kept RTL/LTR support and did not touch Dashboard, Factory, Gemini, PDF, or stage content.

## Files
- `assets/css/namaa-mobile-menu-overlay-bug-fix.css`
- `assets/js/namaa-mobile-menu-overlay-bug-fix.js`
- `index.html`
