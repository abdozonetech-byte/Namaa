# Upgrade 26 — Mobile Chatbot Stability Fix

Scope: landing chatbot only.

## What changed
- Added a focused mobile chatbot CSS layer: `assets/css/namaa-mobile-chatbot-stability.css`.
- Added a small stability controller: `assets/js/namaa-mobile-chatbot-stability.js`.
- Improved floating Namaa avatar button positioning, size, z-index, accessibility labels, and safe-area behavior.
- Improved mobile chat panel as a compact bottom sheet with controlled height, scrollable body, clear header, clear close button, touch-friendly inputs and buttons.
- Added stronger AR/FR/EN accessible labels for open/close/send/voice trigger.
- Added body `namaa-chat-open` state to prevent background scroll while the chat panel is open.
- Preserved existing chatbot smart replies, voice launch button, language sync, popup/brief flow, Factory, Dashboard, Gemini and PDF.

## Not changed
- Voice mode UX is not redesigned here; it remains the next dedicated upgrade.
- No Gemini, PDF, dashboard content, or factory logic changes.
