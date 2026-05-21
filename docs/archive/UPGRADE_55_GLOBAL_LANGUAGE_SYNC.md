# Upgrade 55 — Global Language Sync System

## Scope
This upgrade centralizes Namaa UI language behavior across the static landing pages, popup/brief flow, factory page, saved project popup, and React dashboard.

## Main rule
The global UI language is stored in one primary key:

- `namaa_lang`

The system also mirrors the value to compatibility aliases:

- `namaa_language`
- `namaa_selected_language`
- `namaa_ui_language`

## Behavior
When the user changes language from the website selector:

1. `html[lang]` is updated.
2. `html[dir]` becomes `rtl` for Arabic and `ltr` for French/English.
3. Body receives `is-rtl` or `is-ltr`.
4. Landing translations update immediately.
5. Popup labels and default language follow the selected UI language.
6. Factory reads the same global language.
7. React dashboard reads the same global language and re-renders labels.

## Implementation files

- `assets/js/namaa-language-sync.js`
- `assets/js/namaa.js`
- `assets/js/namaa-factory.js`
- `dashboard-react/src/utils/projectStateBridge.js`
- `dashboard-react/src/App.jsx`
- rebuilt assets in `assets/dashboard-react/`

## Important rules

- Do not use different language keys in different pages.
- Do not hardcode a page language if `namaa_lang` exists.
- Arabic must always set RTL.
- French and English must always set LTR.
- Dashboard language must follow the selected website language.
- Project content generation language can still be saved in the project brief, but the UI language must be controlled by `namaa_lang`.
