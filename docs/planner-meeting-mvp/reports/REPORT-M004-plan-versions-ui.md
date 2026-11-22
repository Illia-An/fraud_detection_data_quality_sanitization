# REPORT-M004 - Plan versions UI + compare

| Field | Value |
|-------|-------|
| Spec | [SPEC-M004](../SPEC-M004-plan-versions-ui.md) |
| Date | 2026-11-22 |
| Branch | `feat/planner-meeting-mvp` |
| Result | **GREEN** |
| Commit | (this change set) |

## What was done

1. Hooks `usePlanVersions` / `usePlanVersion` over existing GET APIs.
2. Pure helpers `planVersionsCompare.ts`: year filter, Original/Updated roles, network + month×store compare summary.
3. Footer disclosure **Plan versions**: list for planning year, set active (`activePlanVersionId`), compare vs Original.
4. Save Plan invalidates the versions list query.
5. i18n EN/HE; tests for helpers, panel (empty + two-version compare), PlannerPage disclosure.

## Checks (actually run)

| Check | Command | Result |
|-------|---------|--------|
| Focused | `npm run test:run -- …planVersionsCompare… PlannerPlanVersionsPanel… PlannerPage…` | **15 passed** |
| tsc | `npx tsc -b` | exit 0 |

## Acceptance vs SPEC

| Criterion | Met? | Notes |
|-----------|------|-------|
| After two Saves, ≥2 versions visible | yes | list from API filtered by planning year |
| Compare shows network-level diff | yes | target / mean / as-of + store matrix summary |
| Active version drives subsequent simulation | yes | set active → store; sim already sends `active_plan_version_id` |
| Tests | yes | |

## Risks / follow-ups

- Compare loads full payloads for baseline + selected only (list stays meta-light).
- M005 deviations can reuse active version + simulation gap surfaces.

## Rollback

Remove `PlannerPlanVersionsPanel` from footer; Keep Save API unchanged.
