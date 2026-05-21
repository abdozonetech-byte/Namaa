# Upgrade Fix 04 — One Builder State Schema

## Scope
This troubleshooting upgrade stabilizes only the landing project builder state. It does not change the Factory UI, Gemini, PDF, navbar, mobile menu, or Stage 01 dashboard content/design.

## Problem
The landing page contained two builder implementations:

- a legacy `#projectPopup` wizard with `saveWizardData()` and old localStorage fields;
- the current `#projectBuilderModal` builder with Region → City flow and the newer Stage 01 data needs.

Even if the legacy markup was no longer visible, its initializer still existed in the DOM-ready startup path. This made the state layer harder to trust and increased the risk of saving a partial/old project brief.

## Fix
- Disabled the legacy `initProjectPopup()` startup call.
- Kept `#projectBuilderModal` as the single canonical builder.
- Added `BUILDER_SCHEMA_VERSION = namaa-builder-v2.1`.
- Added `buildCanonicalBriefPayload()` and `persistCanonicalBrief(payload)`.
- The builder now saves one consistent `namaa_project_brief` object including:
  - `schemaVersion`
  - `source`
  - `projectName` / `name`
  - `idea`
  - hidden internal `stage: idea`
  - `category`, `subcategory`, `niche` and labels
  - `market`, `marketScope`, `region`, `regionLabel`
  - `city`, `cityLabel`, `marketLabel`
  - `language`, `outputLang`
  - `goal`
  - `createdAt`
- Added compatibility localStorage keys for older readers.
- Builder now prepares dashboard routing by setting Stage 01 / `concept` as the next dashboard view.

## QA
Added `tests/namaa-fix04-one-builder-state-schema.test.js`.

The test verifies:
- canonical modal exists;
- legacy popup markup is not present;
- legacy initializer is not called;
- the canonical payload helper exists;
- the hidden project stage defaults to `idea`;
- `marketScope` and output language compatibility keys are saved;
- dashboard Stage 01 routing flags are prepared;
- visible builder steps skip the removed project stage question.
