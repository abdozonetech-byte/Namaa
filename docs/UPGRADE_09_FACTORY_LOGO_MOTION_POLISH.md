# Upgrade 9 — Factory Logo & Premium Motion Polish

## Done

- Improved the Factory top logo area with a premium animated logo mark.
- Added a compact “Namaa Engine” status capsule beside the logo.
- Added lightweight glow, sweep, orbit, and signal animations.
- Added multilingual labels for the engine status in French, Arabic, and English.
- Preserved Arabic RTL and French/English LTR behavior.
- Kept the React Factory lightweight and isolated.
- Rebuilt the Factory React app and copied the production assets to `assets/factory-react/`.

## Preserved

- Landing → Popup/Brief → Factory → Dashboard flow.
- Factory progress and unlock behavior.
- Namaa avatar behavior.
- No Gemini implementation.
- No PDF implementation.
- No final stage content.

## Performance

- CSS/SVG-like lightweight motion only.
- No new heavy libraries.
- `prefers-reduced-motion` respected.
