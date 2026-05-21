# Upgrade 24 — Mobile Navbar & Menu Fix

## Scope
Focused fix for the landing page mobile navbar and menu only.

## What changed
- Added `assets/css/namaa-mobile-navbar-menu-fix.css`.
- Added `assets/js/namaa-mobile-navbar-menu-fix.js`.
- Linked both files in `index.html` after the existing navbar fixes.

## Improvements
- Mobile header is now sticky, compact, and readable.
- Hamburger button has a stable premium state and visible open/close animation.
- Mobile menu opens as a polished glass panel with correct z-index and safe-area spacing.
- Links, CTA, and language selector are touch-friendly.
- Language dropdown works inside the mobile menu without breaking layout.
- Menu closes on link click, outside click, Escape, desktop resize, and language change.
- Arabic RTL and French/English LTR alignment are preserved.
- No changes to desktop navbar, dashboard, factory, Gemini, PDF, chatbot, or stage content.

## Performance
- CSS-only visual animation with tiny defensive vanilla JS.
- No new heavy libraries.
- Respects `prefers-reduced-motion`.
