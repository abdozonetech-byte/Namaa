# Upgrade 35 — Arabic Navbar Center Alignment Final Fix

## Scope
Focused desktop-only Arabic/RTL landing navbar alignment fix.

## What changed
- Added `assets/css/namaa-arabic-navbar-center-final.css` and loaded it after previous Arabic navbar overrides.
- Forced the Arabic desktop navbar into one compact row with the same visual rhythm as the French navbar.
- Vertically centered logo, nav links, language selector, and CTA inside the navbar.
- Removed oversized vertical spacing and prevented the Arabic navbar from behaving like a tall section/card.
- Preserved Cairo typography and RTL alignment.
- Preserved French/English navbar behavior and mobile menu logic.

## Not touched
- React Dashboard
- React Factory
- Gemini
- PDF
- Stage content
- Chatbot/voice logic
