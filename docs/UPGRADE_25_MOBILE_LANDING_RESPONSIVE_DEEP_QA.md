# Upgrade 25 — Mobile Landing Responsive Deep QA

## Scope
Landing page mobile responsive polish only.

## What changed
- Added `assets/css/namaa-mobile-landing-deep-qa.css` as a focused mobile override layer loaded after the navbar/mobile CSS.
- Added body marker class `upgrade-25-mobile-landing-qa`.
- Rebalanced the mobile/tablet hero so the value, title, input, CTA, avatar, and chips render as a mobile-native experience.
- Improved dashboard preview responsiveness with compact mockup behavior and horizontal stage rail on small screens.
- Improved outputs, why, next-step, footer, and CTA stacking on mobile.
- Added stronger Arabic mobile typography rules: Cairo-safe spacing, no negative letter spacing, improved RTL direction, better line-height, and right-aligned mobile content.
- Added no-overflow safeguards for landing media and sections.

## Not changed
- Desktop navbar logic from Upgrade 23.
- Mobile navbar/menu logic from Upgrade 24.
- Chatbot/voice, Factory, Dashboard, Gemini, PDF, and stage content.

## QA checklist
- No horizontal overflow on landing mobile.
- Hero title does not break word-by-word.
- CTA and input are easy to tap.
- Avatar and service chips remain readable and do not overflow.
- Arabic landing typography is readable and RTL-safe.
- Dashboard preview is compact on mobile.
