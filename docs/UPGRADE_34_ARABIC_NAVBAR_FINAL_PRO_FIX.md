# Upgrade 34 — Arabic Navbar Final Pro Fix

Focused fix for the Arabic/RTL desktop landing navbar.

## Scope
- Landing page desktop Arabic navbar only.
- No Dashboard, Factory, Gemini, PDF, stage content, or mobile-menu logic changes.

## Fixes
- Forces Arabic desktop navbar into the same compact single-row structure as the French navbar.
- Uses explicit grid template areas: actions / links / brand.
- Keeps the Namaa logo aligned on the RTL side.
- Keeps links centered in one row.
- Keeps language selector and CTA compact and aligned.
- Prevents the nav menu from becoming a tall section/card on desktop.
- Preserves Cairo typography and proper RTL text flow.

## QA Notes
- Verified CSS is scoped to `html[dir="rtl"]` and desktop widths only.
- French/English navbar CSS is not changed.
