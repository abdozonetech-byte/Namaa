# Upgrade 31 — Arabic Desktop Navbar Match French Quality

Scope: Arabic/RTL desktop landing navbar only.

## Goal
Make the Arabic desktop navbar match the French navbar quality and proportions without becoming a tall section/card.

## Changes
- Forced Arabic desktop navbar into one compact grid row.
- Fixed implicit CSS grid row issue by setting `grid-row: 1` for brand, links, and actions.
- Matched French navbar height/proportions.
- Kept logo on the correct RTL side.
- Kept nav links centered and aligned on one row.
- Kept CTA and language selector compact and aligned.
- Preserved Cairo typography and RTL text handling.
- Added responsive desktop rules for smaller laptop widths.

## Not touched
- French/English navbar behavior.
- Mobile menu.
- Dashboard.
- Factory.
- Gemini/PDF/stage content.
