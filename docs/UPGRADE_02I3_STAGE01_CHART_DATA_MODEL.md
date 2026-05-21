# Upgrade 02I-3 — Stage 01 Chart Data Model

## Scope
This upgrade defines the chart-ready data model for Stage 01 / Project Concept as a Morocco-only market-readiness study. It does **not** rebuild the visual dashboard yet.

## What changed
- Added `assets/data/namaa-kb/stages/concept-chart-model.json`.
- Updated `assets/data/namaa-kb/stages/concept.json` to version `2.3.0` with `chartDataModel`.
- Updated `assets/data/namaa-kb/manifest.json` to version `2.4.0` with `stages.conceptChartModel`.
- Added chart-plan generation to `dashboard-react/src/data/conceptOutput.js` so the next UI upgrade can render charts from ready data instead of fake visual numbers.

## Chart model principles
- Charts are used only when they improve decision-making.
- No decorative or invented statistics.
- Official numbers, support claims, legal/formality guidance and institutional claims must show readable sources and review/freshness metadata.
- Approximate competition/density values must be labelled as approximate signals.
- The visual renderer must stay lightweight: SVG/CSS microcharts or Recharts only when needed, with one-time animations and reduced-motion support.

## Chart families prepared
- `metric_card` for snapshot or population/local context.
- `signal_bar` for market signal components.
- `pressure_meter` for competition or field-density pressure.
- `checklist_meter` / `readiness_radar` for legal and support readiness.
- `donut_gauge` for initial opportunity decision and source confidence.

## Not touched
- No visual chart rendering yet.
- No Factory changes.
- No Gemini UI changes.
- No PDF changes.
- No navbar or popup flow changes.
- No other stages changed.

## Next recommended upgrade
**02I-4 — Stage 01 Premium Chart Renderer UI**: render the chart-plan data inside Stage 01 using lightweight animated charts.
