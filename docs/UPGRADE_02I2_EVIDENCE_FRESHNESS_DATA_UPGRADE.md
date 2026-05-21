# Upgrade 02I-2 — Evidence & Freshness Data Upgrade

Scope: Stage 01 knowledge base and client-safe source metadata only.

What changed:
- Added `assets/data/namaa-kb/sources/stage-01-evidence-freshness.json`.
- Added claim families for population, company creation, regional investment, support programs, digital signals, competition estimates, and legal/formality readiness.
- Added source-level evidence metadata: claim families, last reviewed date, freshness label, verification mode, and client source date.
- Updated Stage 01 blueprint and manifest to require evidence/freshness rules before showing important claims.
- Updated dashboard source cards to show readable freshness/review labels without exposing internal source IDs.

Important policy:
- Exact amounts, deadlines, eligibility, active program status, and exact competitor counts require live verification before being displayed as exact.
- Approximate or sampled data must be labelled as approximate and include review/collection date.
- Source chips should appear only for evidence-backed claims, not for every strategic idea.

No Factory, Gemini UI, PDF, navbar, popup flow, or other stages were changed.
