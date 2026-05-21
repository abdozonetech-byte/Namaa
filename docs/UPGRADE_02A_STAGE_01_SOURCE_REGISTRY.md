# Upgrade 02A — Stage 01 Source Registry

Scope: Project Concept source architecture only. No dashboard, factory, mobile, navbar, PDF, or visual layout changes.

## What changed

- Added `assets/data/namaa-kb/sources/stage-01-source-registry.json`.
- Updated `assets/data/namaa-kb/manifest.json` to version `1.1.0` and registered the Stage 01 source file.
- Updated the browser knowledge-base loader so Stage 01 context packs can include curated sources.
- Updated the Netlify Gemini function so Gemini receives the Stage 01 source registry as compact context.

## Why this matters

Stage 01 now has a curated Morocco-focused source registry. Namaa can use it to decide which official/source-backed references are relevant for a project idea before generating concept cards.

The registry does not make live claims by itself. It gives Namaa a safe source map. Exact program status, deadlines, eligibility, and amounts must be verified live before being shown as precise facts.

## Source groups included

- Maroc PME
- CRI-Invest
- CasaInvest / CRI Casablanca-Settat
- TAMWILCOM
- FORSA
- ANAPEC
- OMPIC
- HCP
- DataReportal Morocco digital reports
- Ministry of Industry and Commerce / Fonds de Soutien à l’Innovation
- ADA / Chabab Agri
- AMDIE / Investment Charter

## Rule for the next upgrade

Upgrade 02B should convert these sources into Stage 01 knowledge cards: opportunity signal, support opportunity, market signal, legal/formalization readiness, risk, and next action.
