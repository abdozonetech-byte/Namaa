# Upgrade 3 — Next Generation Namaa Chatbot & Voice Experience

## Scope
This upgrade improves the Namaa chatbot and voice experience without touching Gemini, PDF export, React Dashboard content, or the main project flow.

## What changed
- Added `assets/js/namaa-chatbot-v3.js` as a lightweight enhancement layer.
- Made the chat popup more compact, organized, premium, and easier to understand.
- Kept the official Namaa avatar style.
- Added smart offline replies for simple questions about Namaa, outputs, the Factory, the founder, and project start guidance.
- Added quick prompt chips in Arabic, French, and English.
- Improved chat input behavior so the assistant can answer before pushing the user to start a project.
- Refined the voice mode into a compact premium voice sheet/panel instead of a large confusing panel.
- Added voice quick prompts, compact transcript, clear controls, avatar listening/pulse style, founder CTA, and project CTA.
- Preserved language sync and RTL/LTR behavior.

## Important rules
- This is an offline/local smart assistant layer, not a real AI API integration.
- Do not expose Gemini/Nano Banana keys in frontend code.
- Future real AI chat/voice must go through serverless/backend functions.
- Keep the chat short and guide users toward starting a project or contacting the founder.
- Avoid endless conversations.

## Files changed
- `index.html`
- `assets/js/namaa-chatbot-v3.js`
- `assets/css/namaa.css`
- `NAMAA_AGENT_GUIDE.md`
