# Upgrade 42 — React Dashboard Mobile UX

This upgrade improves the isolated `dashboard-react/` app only.

## Scope

- Keep Landing / Popup / Factory as static HTML/CSS/JS + GSAP.
- Keep the React dashboard isolated.
- Do not connect React to production yet.
- Do not add Gemini content.
- Do not add final stage content.

## Improvements

- Mobile-first sticky topbar with compact project title, horizontal metadata chips, and safe-area support.
- Exit action becomes compact on very small screens while keeping the full label on larger screens.
- Mobile bottom navigation improved with stage number + icon + label where space allows.
- On very small screens, labels hide and icons/numbers remain readable.
- Right intelligence panel becomes a horizontal swipeable card rail on mobile.
- Stage pills, project snapshot, and tabs become touch-friendly horizontal rails.
- Stage hero, statistics card, chart, and slot cards become more compact on mobile.
- RTL/LTR layout is respected for Arabic, French, and English.
- No heavy library added; performance stays based on CSS, React, and Motion already present.

## Performance Rules

- Use safe-area insets for mobile devices.
- Avoid horizontal body overflow.
- Use CSS-only responsive behavior.
- Keep Motion usage already defined in the dashboard; no new animation dependency.
- Respect existing `prefers-reduced-motion` rules.
