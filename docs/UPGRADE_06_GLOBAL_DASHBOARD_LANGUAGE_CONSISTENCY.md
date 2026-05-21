# Upgrade 6 — Global Arabic/French/English Dashboard Consistency

## Goal
Make the React Dashboard fully respect the selected global language:
- Arabic: all dashboard labels, stage names, buttons, right panel, empty slots and status labels in Arabic with RTL.
- French: all dashboard UI in French with LTR.
- English: all dashboard UI in English with LTR.

## What changed
- Added `src/utils/dashboardI18n.js` as the single dashboard UI copy layer for navigation, ARIA labels, slots and global dashboard labels.
- Updated Sidebar, MobileNav, Topbar, RightPanel, WorkspaceStats and StageSlotCard to use the selected language instead of hardcoded English/French labels.
- Improved `projectStateBridge.js` so category and language labels are regenerated in the current UI language instead of reusing stale saved labels.
- Added known category aliases, including Beauty/Wellness, Restaurant/Food and Moroccan market values, so switching language updates visible project metadata.
- Added RTL layout rules so the desktop dashboard moves the sidebar to the right and reorders the main workspace/right panel when Arabic is selected.
- Kept LTR layout for French and English.
- Rebuilt the React dashboard and updated production assets in `assets/dashboard-react/`.

## Not changed
- No Gemini integration.
- No final stage content.
- No PDF export.
- No dashboard redesign beyond language consistency and RTL/LTR layout support.
