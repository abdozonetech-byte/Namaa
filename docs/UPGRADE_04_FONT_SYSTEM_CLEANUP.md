# Upgrade 4 — Premium Multilingual Font System + Project Cleanup

## Implemented

- Added a unified premium multilingual font system.
- French/English: Manrope for body text and Plus Jakarta Sans for display/headings.
- Arabic: IBM Plex Sans Arabic for body text and Noto Kufi Arabic for display/headings.
- Added `assets/css/namaa-fonts.css` and applied final overrides in global CSS.
- Updated React dashboard typography in `dashboard-react/src/styles/dashboard.css`.
- Updated Google Fonts links across HTML pages.
- Preserved Arabic RTL and increased Arabic line-height to avoid cramped letters.
- Cleaned production root by archiving old upgrade/report markdown files to `docs/archive/`.
- Removed local `node_modules` from the deliverable; use `npm install` inside `dashboard-react/` if dev dependencies are needed later.

## Runtime notes

- Production dashboard still loads the built React assets from `assets/dashboard-react/`.
- Landing/popup/factory remain static HTML/CSS/JS + GSAP.
- No Gemini, PDF, or content-generation logic was changed.
