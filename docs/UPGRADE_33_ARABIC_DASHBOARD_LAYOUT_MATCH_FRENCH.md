# Upgrade 33 — Arabic Dashboard Layout Match French Quality

Scope: React Dashboard only.

## Goal
Make the Arabic/RTL dashboard match the French dashboard quality, rhythm, and organization while preserving true RTL behavior.

## What changed
- Added `dashboard-arabic-layout-v33.css` as a final focused RTL override layer.
- Preserved the right-side sidebar/menu for Arabic.
- Rebalanced the Arabic dashboard topbar so it stays compact like French.
- Rebuilt the workspace grid so Arabic uses a mirrored but equally dense layout.
- Prevented stage cards from becoming scattered, pushed down, or too narrow.
- Aligned the project console with the top of the workspace and kept it organized.
- Improved Arabic typography, line-height, title balance, and card text readability.
- Kept French/English behavior untouched.

## Not changed
- No Gemini changes.
- No PDF changes.
- No stage content generation.
- No landing, popup, or factory logic changes.
