# Upgrade 02H — Popup City Distance + Simplified Builder Flow

## Scope
- Popup/project builder only.
- Geo knowledge-base distance metadata only.
- No dashboard, Factory, Gemini UI, PDF, navbar, or stage output changes.

## Changes
1. Added approximate road-distance metadata from each regional hub city to every city in `morocco-cities.json`.
2. Added hub city metadata to `morocco-regions.json`.
3. Updated the popup city cards so each city can display a multilingual distance label:
   - Arabic: `تقريباً X كم من ...`
   - French: `env. X km de ...`
   - English: `approx. X km from ...`
4. Removed the visible “project stage / idea vs launch / existing” question from the popup. The default internal stage remains `idea` so downstream logic stays stable.
5. Updated the builder flow to become: Project name → Domain → Branch → optional detail → Region → City → Language.
6. Added a QA test for distance coverage and simplified popup flow.

## Distance policy
Distances are approximate road-distance orientation values for UX and early local context. Exact route distance, travel time, road conditions, and road closures require live verification before operational use.
