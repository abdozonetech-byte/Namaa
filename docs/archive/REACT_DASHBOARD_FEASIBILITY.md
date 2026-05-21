# Upgrade 37 — React Dashboard Feasibility & Setup

## Current project detection

The current Namaa app is a static HTML/CSS/JS project.

Main live files:

- `index.html`
- `factory.html`
- `project-result.html`
- `assets/css/namaa.css`
- `assets/js/namaa.js`
- `assets/js/namaa-factory.js`
- `assets/js/namaa-gsap-foundation.js`
- `netlify/functions/gemini-stage.js`

There is no existing React/Vite/Next app in the live project root.

## Decision

Do not migrate the full Namaa website to React.

Keep:

- Landing page: static + GSAP
- Popup/brief flow: static + GSAP
- Factory: static + GSAP
- Dashboard: can become React/Vite + Motion in a controlled future upgrade

## What was added

A new isolated folder:

- `dashboard-react/`

This folder contains a Vite React dashboard prototype structure prepared for the future.
It is not connected to the production flow yet.

## Why this is safe

- No production HTML file was replaced.
- `project-result.html` still works as the live dashboard.
- Netlify publish settings were not changed.
- No API keys were added.
- No Gemini logic was changed.
- No final dashboard content was added.

## Next possible upgrades

- Upgrade 38: Build React Dashboard Shell to match the final SaaS layout.
- Upgrade 39: Connect React dashboard to the current production route.
- Upgrade 40: Add Motion stage transitions and polish.
- Upgrade 41: Build the React empty slot system per stage.
- Upgrade 42: Mobile-first React dashboard UX.
