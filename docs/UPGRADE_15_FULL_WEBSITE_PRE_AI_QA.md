# Upgrade 15 — Full Website Pre-AI QA & UI/UX Stabilization

## Goal
Run a full stabilization pass before moving to AI/Gemini stage generation. The objective is to keep Namaa visually premium, organized, multilingual, responsive and ready for the next content phase.

## Scope reviewed
- Landing page
- Popup / brief flow foundation
- React Factory page
- React Dashboard production bridge
- Namaa Marketing page
- Chatbot / voice trigger foundation
- About / Contact secondary pages
- Language synchronization
- HTML asset references
- JavaScript syntax
- React build outputs

## Fixes and improvements
- Added `assets/css/namaa-preai-qa.css` as a lightweight final UI/UX safety layer.
- Added stronger typography and overflow guards for French, English and Arabic.
- Added Arabic Cairo safeguards across landing, factory and dashboard contexts.
- Added mobile-safe layout rules for landing sections, floating assistant and back-to-top button.
- Added Factory layout safeguards to avoid duplicate visual clutter and preserve one clear progress hierarchy.
- Added Dashboard layout safeguards to prevent random overflow, keep the menu icon-only, and improve mobile bottom navigation.
- Improved secondary About and Contact pages to match the French default site direction and premium Namaa styling.
- Fixed the global language sync event compatibility by dispatching both:
  - `namaa:language-changed`
  - `namaa:language-change`
- Rebuilt dashboard/factory assets and re-synced production asset references.
- Rechecked top-level HTML asset references.
- Rechecked JavaScript syntax for all `assets/js/*.js` files.

## Not changed
- No Gemini integration was added.
- No PDF/export logic was added.
- No final stage content was generated.
- No API keys were added to frontend code.
- The flow remains: Landing → Popup/Brief → React Factory → React Dashboard → Exit.

## Next recommended phase
Move to stage content architecture:
1. Stage Data Schema Preparation
2. Stage 01 Project Concept UI
3. Gemini Integration for Stage 01 only
