# Upgrade 30 — Arabic Navbar + Arabic Dashboard RTL Organization Fix

## Scope
Focused on Arabic UI consistency for:
- Landing desktop Arabic navbar
- React Dashboard Arabic/RTL layout

No Gemini, PDF, backend, Factory logic, popup flow, chatbot logic, or stage content was changed.

## What changed

### Arabic Landing Navbar
- Added `assets/css/namaa-arabic-navbar-fix.css` and loaded it after existing navbar/mobile styles.
- Arabic desktop navbar now uses the same compact premium height as French.
- Logo, central nav links, language selector, and CTA are aligned in a proper RTL layout.
- Removed the oversized section-like Arabic navbar behavior on desktop.
- Preserved French/English navbar behavior.
- Added medium breakpoint safeguards to avoid overflow.

### Arabic React Dashboard
- Added `dashboard-react/src/styles/dashboard-arabic-rtl-organization.css` and imported it after the existing dashboard styles.
- Reorganized the Arabic dashboard layout with a true RTL product structure.
- Sidebar/menu is positioned consistently for RTL and no longer creates awkward layout gaps.
- Main content, stage cards, topbar, project console, and slot cards now respect Arabic text direction and Cairo typography.
- Stage grids use a stable layout direction while card content remains RTL to prevent scattered card placement.
- Improved Arabic line-height, text alignment, tooltip positioning, panel cards, and responsive behavior.
- Rebuilt the React Dashboard and updated `project-result.html` production asset references.

## QA performed
- React Dashboard build completed successfully with Vite.
- Production dashboard assets were copied to `assets/dashboard-react/`.
- `project-result.html` was updated to the new hashed CSS/JS assets.
- Basic local asset reference check was performed.
- JavaScript syntax check was performed for custom JS files.
