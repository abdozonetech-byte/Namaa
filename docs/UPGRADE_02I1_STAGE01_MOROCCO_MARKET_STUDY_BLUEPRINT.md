# Upgrade 02I-1 — Stage 01 Morocco Market Study Blueprint

## Scope
This upgrade defines the next-generation information blueprint for Stage 01 / Project Concept. It does not rebuild the visual dashboard yet. It prepares the data and rules required before the chart model and UI rebuild.

## Why
The previous Stage 01 output contained useful content but still mixed too many general insights, repeated sources, and lacked a strict Morocco-first market-study structure. The user wants Stage 01 to behave like a concise Moroccan pre-feasibility study, not a marketing strategy.

## Added
- `moroccoMarketStudyBlueprint` in `assets/data/namaa-kb/stages/concept.json`.
- Clear include/exclude boundary for Stage 01.
- Final section map:
  1. Project snapshot
  2. Local and regional context
  3. Market signal
  4. Field density and competition
  5. Legal and support readiness
  6. Initial opportunity decision
  7. First validation actions
  8. Sources used
- Claim policy: when a source is mandatory, when reasoning can be unsourced, and how approximate information should be labelled.
- Chart policy: what deserves a chart, what must stay text, and how to keep charts lightweight.
- Morocco-only policy.
- Local/regional/national/online scope logic.
- Dashboard quality rules to prevent empty placeholders, repeated sources, and Stage 04 marketing-strategy overlap.

## Not changed
- No dashboard visual rebuild yet.
- No Recharts implementation yet.
- No Factory, Gemini UI, PDF, navbar, popup flow, or other stage changes.

## Next recommended upgrade
Upgrade 02I-2 — Evidence & Freshness Data Upgrade. This should enrich the KB with source dates, freshness labels, claim types, and source-to-section mapping before chart values are computed.
