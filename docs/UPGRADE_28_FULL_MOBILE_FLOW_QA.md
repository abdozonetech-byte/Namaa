# Upgrade 28 — Full Mobile Flow QA

## Scope
Final mobile flow stabilization after separate upgrades for mobile navbar, landing, chatbot, and voice.

## What changed
- Added `assets/css/namaa-mobile-flow-qa.css` as a final mobile safeguard layer.
- Added `assets/js/namaa-mobile-flow-qa.js` to coordinate menu/chat/voice overlays.
- Prevented multiple mobile overlays from staying open together.
- Added safe-area and viewport safeguards for mobile browser chrome.
- Added language/RTL sync checks across landing, factory, dashboard and static pages.
- Added no-overflow protections for mobile sections, chat panel, voice panel and navbar menu.
- Preserved reduced-motion support.

## Verified flow target
Landing → mobile menu → language switch → popup/brief → factory → dashboard → exit → home.

## Not touched
- Gemini integration
- PDF export
- final stage content
- backend/serverless functions
- React Dashboard content generation
