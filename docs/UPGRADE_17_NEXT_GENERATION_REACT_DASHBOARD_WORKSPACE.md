# Upgrade 17 — Next Generation React Dashboard Workspace

## Scope
React Dashboard UI/UX only. No Gemini, no PDF export, no final stage content.

## What changed
- Added `dashboard-nextgen-workspace.css` as a focused dashboard refinement layer.
- Rebalanced the dashboard shell with a wider main workspace and a stronger project console.
- Improved topbar, right panel, sidebar, stage headers, and placeholder cards.
- Added stage-specific visual density rules so every stage has a more intentional layout.
- Improved motion-safe hover/reveal details with CSS only, while preserving Motion for React stage transitions.
- Strengthened Arabic/RTL typography handling inside the dashboard using Cairo-safe spacing and line-height.
- Rebuilt the React Dashboard and updated production asset references in `project-result.html`.

## Performance rules kept
- No canvas.
- No particles.
- No heavy chart library.
- CSS Grid + responsive CSS.
- SVG chart remains lightweight.
- Motion remains limited to React transitions.
- `prefers-reduced-motion` respected.

## Preserved
- Landing → Popup/Brief → React Factory → React Dashboard → Exit flow.
- Multilingual language sync.
- Empty/slot-based dashboard.
- Existing Namaa dark premium identity with gold/cyan accents.
