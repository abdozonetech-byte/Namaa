# Upgrade 41 — React Dashboard State Bridge

This upgrade connects the isolated React dashboard foundation to the existing Namaa project state without replacing the current production dashboard yet.

## Scope

- React dashboard remains inside `dashboard-react/` only.
- Landing, popup, factory, and current `project-result.html` remain static and unchanged.
- No Gemini stage generation was implemented.
- No final stage content was added.

## What was added

### 1. Central state bridge

New file:

```txt
dashboard-react/src/utils/projectStateBridge.js
```

It reads and normalizes the existing Namaa storage keys:

- `namaa_project_brief`
- `namaa_project_result_state`
- `namaaPremiumProject`
- `namaa_lang`
- `namaa_project_language`
- `namaa_project_name`
- `namaa_project_category`
- `namaa_project_market`
- `namaa_project_city`
- `namaa_project_idea`
- `namaa_project_result_ready`
- `namaa_project_result_completed_at`

### 2. Live React hook

Updated:

```txt
dashboard-react/src/hooks/useNamaaProjectState.js
```

The hook now:

- reads the normalized project snapshot,
- tracks localStorage updates,
- respects FR/AR/EN,
- sets RTL for Arabic,
- records when the React dashboard is opened.

### 3. Saved active stage

The React dashboard now remembers the last selected stage using:

```txt
namaa_react_dashboard_active_stage
```

### 4. Project-aware dashboard shell

Updated:

- `Topbar.jsx`
- `RightPanel.jsx`
- `WorkspaceStats.jsx`
- `StageView.jsx`
- `StageSlotCard.jsx`

The dashboard now shows real project metadata from the brief/result state:

- project name,
- field/category,
- market/city,
- output language,
- ready/draft status,
- completion date when available.

### 5. Still empty / slot-based

Only project metadata is displayed. The strategic stages remain placeholders ready for later Gemini/stage content.

## Next step

Upgrade 42 can focus on either:

1. React Dashboard Mobile UX polish, or
2. connecting the React build to `project-result.html` as an optional production dashboard.
