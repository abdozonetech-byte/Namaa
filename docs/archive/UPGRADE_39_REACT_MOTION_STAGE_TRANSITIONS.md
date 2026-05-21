# Upgrade 39 — React Motion Stage Transitions

This upgrade improves only the isolated `dashboard-react/` workspace.

## What changed

- Added a shared `src/utils/motionConfig.js` file for consistent Motion easing, spring settings, stage variants, and card stagger variants.
- Added directional stage transitions. Moving forward and backward between stages now feels intentional instead of using one generic fade.
- Wrapped the dashboard in `MotionConfig` and `LayoutGroup` so active navigation states and layout motion remain consistent.
- Improved stage view animations with:
  - entrance/exit blur and slide
  - top progress accent line
  - staggered placeholder card reveal
  - subtle hover lift on slot cards
- Improved sidebar and mobile navigation with Motion layout indicators.
- Added lightweight right panel refresh animations when the active stage changes.
- Preserved `prefers-reduced-motion` and CSS fallbacks for accessibility and performance.

## What did not change

- React dashboard is still isolated and not connected to production.
- Landing, popup, and factory remain static HTML/CSS/JS + GSAP.
- No Gemini implementation.
- No final dashboard content added.
- No heavy animation libraries added beyond the existing `motion` dependency.

## Performance rules respected

- Uses transform/opacity/filter only for the main transitions.
- Keeps animations short and spring-based.
- Uses Motion progressive layout animation only in the React dashboard.
- Includes reduced-motion support.
