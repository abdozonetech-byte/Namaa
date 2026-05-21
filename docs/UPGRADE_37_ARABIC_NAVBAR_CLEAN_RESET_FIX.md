# Upgrade 37 — Arabic Navbar Clean Reset Fix

## Scope
Focused fix for the Arabic/RTL desktop landing navbar only.

## Problem
Previous incremental RTL navbar overrides created overlapping between the CTA, language selector, and centered nav links. The Arabic navbar no longer matched the French navbar quality.

## Fix
- Added a final scoped CSS reset: `assets/css/namaa-arabic-navbar-clean-reset.css`.
- Rebuilt desktop Arabic navbar using a stable CSS Grid mirror of the French layout:
  - Actions on the left.
  - Navigation links centered.
  - Namaa logo on the right.
- Removed absolute positioning conflicts by forcing brand, links, and actions back into grid areas.
- Preserved compact one-row height, Cairo typography, premium hover states, and no vertical empty space.
- Did not touch FR/EN navbar, mobile menu, dashboard, factory, Gemini, PDF, or stage content.

## QA checklist
- Arabic desktop navbar no longer overlaps.
- CTA and language selector remain in the left action zone.
- Links remain centered and readable.
- Logo remains right aligned.
- Mobile behavior is untouched.
