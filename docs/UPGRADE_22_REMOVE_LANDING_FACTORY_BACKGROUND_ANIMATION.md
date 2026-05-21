# Upgrade 22 — Remove Landing Factory Background Animation

This recovery pass removes the full-page animated digital factory background from the landing page so the first hero section can be evaluated on its own.

## Changes
- Removed the `namaa-factory-background.css` stylesheet reference from `index.html`.
- Removed the animated `namaa-factory-atmosphere` background markup from the landing page.
- Removed the `namaa-factory-background.js` script reference from `index.html`.
- Removed the `upgrade-16-digital-factory-bg` body class.

## Preserved
- Landing content and layout.
- Navbar and hero recovery CSS.
- GSAP foundation.
- Floating Namaa assistant and back-to-top behavior.
- Popup/brief flow.
- React Factory.
- React Dashboard.
- Language sync.
- Gemini/PDF untouched.
