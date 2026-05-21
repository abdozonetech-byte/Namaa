# Upgrade Fix 06 — Dashboard CSS Isolation

## Scope
This fix touches only `project-result.html` and the dashboard load/bridge checks. It does not change Factory, Gemini UI, PDF, navbar, popup flow, mobile menu, Stage 01 data, or React dashboard content/design logic.

## Problem
`project-result.html` was still loading several landing/global CSS and JS files in addition to the React dashboard bundle:

- `assets/css/namaa.css`
- `assets/css/namaa-preai-qa.css`
- `assets/css/namaa-landing-recovery.css`
- `assets/css/namaa-mobile-flow-qa.css`
- GSAP / landing motion scripts
- old dashboard body classes such as `dashboard-v05`, `dashboard-workspace-v06`, etc.

This created a high risk of CSS conflicts, old layout overrides, unexpected spacing, old dashboard states, and unstable Stage 01 rendering.

## Fix
`project-result.html` now loads only what the React dashboard page needs:

- Google fonts
- `assets/css/namaa-fonts.css`
- the verified React dashboard CSS bundle
- `assets/js/namaa-knowledge-base.js`
- `assets/js/namaa-language-sync.js`
- the verified React dashboard JS bundle

The page body now uses a single isolated class:

```html
<body data-page="result" class="namaa-result-dashboard-isolated">
```

A small inline loading/fallback style remains so the page can show a clean loader before React mounts.

## Verification
Added QA test:

```txt
tests/namaa-fix06-dashboard-css-isolation.test.js
```

The test verifies:

- no global landing CSS is loaded on `project-result.html`
- no landing GSAP/motion scripts are loaded on `project-result.html`
- old dashboard body version classes are removed
- the React CSS/JS bundles are present
- every local `assets/...` reference in `project-result.html` exists

Status: passed.
