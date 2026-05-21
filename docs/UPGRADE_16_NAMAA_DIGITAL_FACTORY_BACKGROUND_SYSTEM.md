# Upgrade 16 — Namaa Digital Factory Background System

## Goal
Create a full landing-page background atmosphere that feels like Namaa is working inside a premium digital factory, without using heavy video, canvas, or particle libraries.

## Implemented
- Added `assets/css/namaa-factory-background.css`.
- Added `assets/js/namaa-factory-background.js`.
- Linked both files in `index.html` only.
- Added a fixed decorative layer: `.namaa-factory-atmosphere`.
- Added subtle animated grid, gold/cyan flow paths, soft processing glows, scanline, and small nodes.
- Added section-level background glow accents to connect landing sections visually.
- Added scroll-aware background motion using `requestAnimationFrame`.
- Added optional GSAP enhancement if GSAP is available.
- Added `prefers-reduced-motion` support.

## Performance Rules
- No video background.
- No canvas animation.
- No heavy particle library.
- Animation uses CSS gradients, SVG paths, opacity, and transforms.
- Mobile version reduces detail and hides non-essential effects.

## Scope
- Landing page only.
- No changes to Gemini.
- No changes to PDF.
- No changes to React Dashboard content.
- No changes to Factory logic.

## Visual Direction
The background should feel like a quiet digital project factory:
- idea/data flow,
- subtle processing signals,
- factory grid,
- gold/cyan energy,
- smooth premium atmosphere.
