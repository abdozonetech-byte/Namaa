# Upgrade 27 — Mobile Voice Chat UX Fix

## Scope
This upgrade improves only the Namaa mobile voice chat/call experience.

## Changes
- Adds `assets/css/namaa-mobile-voice-ux-fix.css`.
- Adds `assets/js/namaa-mobile-voice-ux-fix.js`.
- Adds the body class `upgrade-27-mobile-voice-ux`.
- Loads the new voice UX CSS/JS in `index.html`.

## UX improvements
- Voice panel becomes a compact premium mobile bottom sheet instead of a heavy full-screen panel.
- Better mobile controls for start/stop/type/mute actions.
- Clearer transcript layout and compact quick prompts.
- Better safe-area, z-index, overflow, and scroll-lock behavior.
- Voice button is more visible and touch-friendly inside the chatbot panel.
- If browser speech recognition is unavailable, typed mode is shown clearly instead of looking broken.

## Performance
- No heavy libraries added.
- Uses CSS transforms/opacity only.
- Respects `prefers-reduced-motion`.

## Not changed
- Gemini was not touched.
- React Dashboard was not touched.
- Factory was not touched.
- PDF/export was not touched.
