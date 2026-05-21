# Namaa React Dashboard Feasibility Setup

This folder is an isolated React/Vite dashboard workspace prepared for a future dashboard migration.

It is not connected to the live Namaa flow yet.

Current live flow remains:

`index.html → popup/brief → factory.html → project-result.html`

## Why this exists

Namaa is currently a static HTML/CSS/JS project. The landing page, popup, and factory should stay static and animated with GSAP.

React + Motion is reserved only for the dashboard because the dashboard will need:

- component-based stages
- cleaner state management
- animated stage transitions
- reusable cards/placeholders
- future Gemini result rendering
- future PDF/export orchestration

## Run locally

```bash
cd dashboard-react
npm install
npm run dev
```

## Build

```bash
cd dashboard-react
npm run build
```

The build output goes to `dashboard-react/dist`.

Do not connect this build to production until the next upgrade explicitly asks for integration.

## Production bridge

Upgrade 43 builds this dashboard and copies the compiled output to:

```txt
../assets/dashboard-react/
```

The root `project-result.html` mounts the React app from that compiled folder and keeps the legacy static dashboard as a fallback.
