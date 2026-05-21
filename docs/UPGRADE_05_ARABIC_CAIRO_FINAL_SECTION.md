# Upgrade 5 — Arabic Cairo Typography + Final Section Organization

## Scope
This upgrade improves Arabic typography and reorganizes the final landing section without touching Gemini, PDF export, or stage content.

## Changes
- Added Cairo to Google Fonts imports across main HTML pages.
- Made Cairo the Arabic source of truth across Namaa:
  - headings: Cairo ExtraBold/Bold style via font-weight 800
  - buttons/labels: Cairo Medium/Bold style via font-weight 700
  - body/paragraphs: Cairo Regular/Medium style via font-weight 400–600
- Removed Arabic negative letter-spacing behavior and reinforced RTL-safe line-height.
- Added landing class `upgrade-05-cairo-final-section`.
- Reorganized the final next-step section:
  - stronger balanced heading block
  - better paragraph width
  - aligned 3-step cards
  - centered CTAs
  - improved mobile layout
  - polished subtle premium card style
- Updated React dashboard Arabic font variables to Cairo and rebuilt dashboard production assets.

## Preserved
- Existing landing → popup/brief → factory → dashboard flow.
- React dashboard production bridge.
- Language sync system.
- Namaa dark/gold/cyan identity.
- Gemini integration untouched.
- PDF/export untouched.
