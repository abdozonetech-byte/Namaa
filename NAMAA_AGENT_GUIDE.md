# Namaa Agent Guide

Namaa is a premium multilingual AI/SaaS project workspace.

## Current architecture

- Landing, popup/brief flow, and Factory remain lightweight static HTML/CSS/JS.
- GSAP is used only for static-page animation orchestration.
- The production dashboard is a React/Vite island mounted inside `project-result.html`.
- Motion is allowed only inside `dashboard-react/` for dashboard transitions.
- Gemini/Nano Banana image generation must stay behind Netlify/serverless functions; never expose API keys in frontend code.

## Premium multilingual font system

Fonts are loaded through Google Fonts in the HTML heads and controlled by:

- `assets/css/namaa-fonts.css`
- `assets/css/namaa.css`
- `dashboard-react/src/styles/dashboard.css`

Chosen system:

- French/English body: Manrope
- French/English display/headings: Plus Jakarta Sans
- Arabic body: IBM Plex Sans Arabic
- Arabic display/headings: Noto Kufi Arabic

Rules:

- Arabic must never use negative letter-spacing.
- Arabic must use generous line-height and correct RTL direction.
- French/English headings may use light negative letter-spacing for premium SaaS style.
- Keep all typography responsive and readable on mobile.
- Do not add random fonts without replacing the full system intentionally.

## Language rules

- French is default.
- Arabic is RTL.
- English is LTR.
- The shared language key is `namaa_lang`.
- Existing aliases may be supported for compatibility, but new code should use `namaa_lang`.
- Changing the website language should affect landing, popup, factory, saved-project popup, and React dashboard.

## Animation rules

Static pages:

- Use GSAP via `assets/js/namaa-gsap-foundation.js`.
- Animate transform and opacity first.
- Keep animations short, elegant, and functional.
- Respect `prefers-reduced-motion`.

React dashboard:

- Use `motion/react` only inside `dashboard-react/`.
- Keep stage transitions, active states, and cards smooth but light.
- Avoid particles, large canvas effects, and heavy continuous animations.

## Dashboard UI rules

- Dashboard is a project workspace, not a normal website page.
- Preserve Namaa identity: dark luxury, gold/cyan accents, organized cards, no random empty spaces.
- Keep dashboard content slot-based until each stage receives its own content upgrade.
- Do not add Gemini final stage content unless explicitly requested.
- Dashboard exit goes directly to `index.html`, not back to Factory.

## Performance rules

- Do not add heavy libraries unless the user explicitly asks and the stack needs them.
- Do not expose secrets in frontend files.
- Keep mobile fast and readable.
- Avoid duplicated CSS/JS and unused production files.

## Project cleanup rule

Upgrade notes and reports should not clutter the production root. Archive non-runtime markdown files in `docs/archive/` unless the user asks to keep them visible.


## Upgrade 1 — Next Generation Dashboard Menu

- The React Dashboard sidebar/menu must use polished favicon/icon-only stage navigation.
- Do not display stage numbers such as 00, 01, 02, 03, 04, 05 inside the sidebar or mobile navigation.
- Active state should be clear, premium, and subtle: gold/cyan rail + soft active capsule, without awkward hover effects above the buttons.
- Sidebar spacing must be balanced with no wasted empty space under the stage menu.
- Keep RTL/LTR behavior consistent: Arabic sidebar can appear on the right through layout direction, tooltips must open away from the rail, and text must remain readable.
- Preserve Namaa dark premium identity, gold/cyan accents, lightweight Motion transitions, and no heavy UI libraries.


## Upgrade 3 — Namaa Chatbot & Voice Rules
- Chatbot popup must stay compact, premium, and easy to understand.
- Keep the official Namaa avatar style in chat and voice.
- Voice mode should be a clean compact panel/sheet with clear controls: talk, type, mute, start project, contact founder.
- Chat/voice can answer simple Namaa questions offline, but real AI must be routed through backend/serverless functions.
- Never expose Gemini/Nano Banana/API keys in frontend JavaScript.
- The assistant should not become an endless conversation; guide users toward the project brief or founder contact when deeper analysis is needed.
- Respect global language sync: French default, Arabic RTL, English LTR.
- Animations must be lightweight, smooth, and respect prefers-reduced-motion.

## Upgrade 5 — Arabic Cairo Typography + Final Section Organization
- Arabic UI must use Cairo as the main font across the project.
- Use Cairo ExtraBold/Bold for Arabic headings, Cairo Medium/Bold for buttons and labels, and Cairo Regular/Medium for paragraphs.
- Do not apply negative letter-spacing to Arabic text.
- Arabic mobile text must keep generous line-height to avoid letters overlapping.
- The final landing section `#next-step` is a premium CTA section and should remain balanced: concise heading, short paragraph, three aligned cards, and centered CTA buttons.
- French/English typography remains Manrope + Plus Jakarta Sans unless a later font upgrade changes it.

## Upgrade 6 done — Dashboard language consistency
- The React Dashboard must use `namaa_lang` as the global language source.
- Arabic dashboards must be fully Arabic and RTL, with the sidebar on the right.
- French and English dashboards must be LTR.
- Do not hardcode new dashboard UI strings in one language only. Add them to the dashboard translation layer or stage blueprints.


## Upgrade 7 — Namaa Avatar Integration

Use `assets/img/namaaavatar-official.png` as the official Namaa 3D avatar. Replace weak single-letter placeholders in Factory/Dashboard only when the avatar improves clarity. Keep avatar usage intentional, premium, lightweight, and consistent with dark/gold/cyan identity.


## Upgrade 8 note — React Factory Experience

The Factory page now uses an isolated React/Vite island stored in `factory-react/` and built into `assets/factory-react/`. Keep Landing/Popup as static HTML/CSS/JS + GSAP. The React Factory must remain lightweight, multilingual, RTL-safe for Arabic, and responsible only for the generation/progress experience before opening `project-result.html`. Do not add Gemini stage content or PDF logic inside the Factory unless a future upgrade explicitly asks for it.

## Upgrade 9 Note — Factory Logo Motion

Factory logo effects should remain premium and lightweight. Use CSS transforms/opacity/filter only, avoid heavy particles/canvas, and respect `prefers-reduced-motion`. The Factory top logo should feel alive but never distract from the avatar, progress, and dashboard unlock CTA.

## Upgrade 10 Note — Popup Brief Language UX
The project brief popup must always follow the global `namaa_lang` language. Arabic must use RTL and Arabic labels/options. French and English must use LTR and translated labels/options. Never leave French option text inside Arabic or English popup steps. The brief popup should remain fast: one question per step, clear choices, Back/Next controls, and no extra content clutter.


## Upgrade 13 — Factory UI/UX Organization Rules
- The React Factory must show only one clear progress bar; avoid duplicate progress indicators under the avatar.
- Keep the official Namaa logo large enough to feel premium, but do not let it dominate the Factory workspace.
- Keep the center avatar as the main focus with lightweight orbit/glow motion.
- Avoid duplicated CTAs; the primary dashboard CTA inside the center Factory panel is the main action.
- Preserve multilingual FR/AR/EN and RTL/LTR behavior.
- Keep the Factory lightweight and avoid heavy animation libraries.

## Upgrade 15 — Full Website Pre-AI QA & UI/UX Stabilization
Before starting Gemini/stage generation work, keep this project stable and visually clean across Landing, Popup, React Factory, React Dashboard, Namaa Marketing, Chatbot, Voice, About and Contact pages.

Rules added in this pass:
- Keep French as the default public language and keep Arabic/English synchronized through `namaa_lang`.
- Dispatch both `namaa:language-changed` and `namaa:language-change` for compatibility with all Namaa modules.
- Use `assets/css/namaa-preai-qa.css` as a final lightweight CSS safety layer for typography, overflow, mobile layout, Factory, Dashboard and secondary pages.
- Do not add Gemini/stage content yet.
- Do not expose image/AI API keys in frontend code.
- Run a syntax/reference check before handing the project to the next phase.


## Upgrade 16 — Digital Factory Background Rules

Namaa landing may use a premium animated background to create the feeling of a digital project factory. Keep it lightweight:

- Use CSS gradients, SVG paths, opacity, and transform-based animation.
- Do not use video backgrounds, heavy canvas effects, or particle libraries.
- The animation must stay subtle and never reduce text readability.
- Mobile must use fewer effects than desktop.
- Always support `prefers-reduced-motion`.
- Background should reinforce Namaa's dark premium identity with gold/cyan accents.
- Do not let decorative layers interfere with clicks, layout, chatbot, popup, factory, or dashboard.


## Upgrade 17 dashboard workspace rule
The React Dashboard has a Next Generation Workspace layer in `dashboard-react/src/styles/dashboard-nextgen-workspace.css`. Keep dashboard changes component-based, stage-specific, and performance-safe. Do not add heavy chart/canvas/particle libraries. Preserve empty premium slots until Gemini stage content is intentionally connected.

## Upgrade 28 — Full Mobile Flow QA
- `assets/css/namaa-mobile-flow-qa.css` is the final mobile safety layer for overflow, safe-area, and overlay positioning.
- `assets/js/namaa-mobile-flow-qa.js` coordinates mobile menu, chatbot, and voice overlays so only one main mobile layer is open at once.
- Do not remove this layer unless replacing it with an equivalent mobile flow coordinator.


## Upgrade 32 note — Dashboard Project Console
The React Dashboard project console/right panel is now treated as a multilingual SaaS information block. Keep it balanced across FR/AR/EN. Arabic must remain RTL with Cairo-safe spacing and no broken text. Do not add Gemini content or PDF logic inside the console until stage data is ready.
