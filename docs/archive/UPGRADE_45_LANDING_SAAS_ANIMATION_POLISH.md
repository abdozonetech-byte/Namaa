# Upgrade 45 — Landing SaaS Content + Smooth GSAP Animation Polish

## Scope
This upgrade focuses on the Namaa landing page experience only.

## What changed
- Added `landing-pro-v45` to the landing page body.
- Reworked landing copy in French, Arabic, and English to explain the SaaS story more clearly:
  - what Namaa is,
  - what the Factory prepares,
  - what the dashboard gives,
  - why to use Namaa,
  - and the final call to action.
- Added a stronger three-step CTA flow:
  1. write the idea,
  2. Namaa prepares it,
  3. open the dashboard.
- Replaced the old landing reveal animation logic with a new GSAP-led animation system.
- Simplified `namaa-motion.js` so it no longer runs legacy landing reveal animations.
- Added premium SaaS visual polish for:
  - hero,
  - dashboard preview,
  - output cards,
  - why cards,
  - next-step CTA.

## Animation rules
- GSAP controls the main landing page animation.
- No heavy libraries added.
- Motion is smooth, short, and functional.
- `prefers-reduced-motion` is respected.
- Legacy reveal effects are not used for the landing page anymore.

## Preserved
- Namaa identity: dark luxury, gold/cyan accents, premium cards.
- Three languages: French default, Arabic RTL, English LTR.
- Existing flow: landing → popup/brief → factory → dashboard.
- React dashboard remains unchanged.
- Gemini and PDF systems were not changed.
