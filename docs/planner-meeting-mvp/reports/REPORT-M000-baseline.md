# REPORT-M000 - Baseline

| Field | Value |
|-------|-------|
| Spec | [SPEC-M000](../SPEC-M000-baseline.md) |
| Date | 2026-11-22 |
| Branch | `feat/planner-meeting-mvp` |
| Result | **GREEN** |
| Commit | `2cf5962` (docs track); gates run on working tree after that commit |
| Tag ancestor | `v1.42.0-planner-inspect-ux` |

## What was done

1. Confirmed branch `feat/planner-meeting-mvp` from merge #47 / tag `v1.42.0-planner-inspect-ux`.
2. Ran web lint, full unit suite, and production build (no product code changes).
3. Recorded Planner entry-point line counts and noted existing plan-store / simulation APIs.

## Metrics

| File | Lines |
|------|------:|
| `web/src/pages/PlannerPage.tsx` | 1438 |
| `web/src/pages/StoreInspectPage.tsx` | 515 |
| `web/src/components/planner/AtRiskPanelsSection.tsx` | 143 |
| `web/src/components/planner/AtRiskExceptionPanel.tsx` | 246 |
| `web/src/components/planner/AtRiskPathPanel.tsx` | 202 |

## Existing APIs (inventory for later SPECs)

| Capability | Location |
|------------|----------|
| Cleansed panel handoff | `processResult` → `buildSanitizedPanelFromProcess` → `panelToSimulationFacts` |
| Save plan version | `POST /plan-versions` via `useSavePlanVersion` |
| List/get versions (client) | `web/src/api/client.ts` (`listPlanVersions` / get by id) — **no Planner UI yet** (M004) |
| Live simulation | `POST /simulation`, `POST /simulation/adjust` |
| Plan store | `src/planner/plan_store.py` (SQLite append-only) |

## Checks (actually run)

| Check | Command | Result |
|-------|---------|--------|
| Lint | `cd web && npm run lint` | exit 0, 0 warnings |
| Unit | `cd web && npm run test:run` | **97 files, 414 tests passed** |
| Build | `cd web && npm run build` | exit 0 (`tsc -b && vite build`) |
| Pytest (filtered) | `uv run pytest … -k "plan or cumulative or simulation"` | **52 passed**; exit 1 only because subset missed global **80% coverage** gate (pre-existing when filtering) |

## Acceptance vs SPEC

| Criterion | Met? | Notes |
|-----------|------|-------|
| Green-before recorded | yes | lint / unit / build |
| Entry points noted | yes | table above |
| No code change | yes | docs/report only |

## Risks / follow-ups

- TtsPlannerPage unit stderr (`act(...)`, out-of-range select) — noise; tests still pass (pre-existing).
- Next: **M001** Refresh / cleansed-slice UX on Planner.

## Rollback

None — documentation only.
