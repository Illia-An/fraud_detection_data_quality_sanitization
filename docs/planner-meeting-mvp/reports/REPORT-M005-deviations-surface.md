# REPORT-M005 - Deviations surface

| Field | Value |
|-------|-------|
| Spec | [SPEC-M005](../SPEC-M005-deviations-surface.md) |
| Date | 2026-11-22 |
| Branch | `feat/planner-meeting-mvp` |
| Result | **GREEN** |
| Commit | (this change set) |

## What was done

1. Remounted orphaned `ChainPlanDashboard` + `ProjectionHeatmap` under At-risk via collapsed **Period deviations & targets matrix** disclosure.
2. Shared Slope month headers (`formatSlopeMonthHeaders`) on both tables.
3. Period rows: Plan / Target / Fact / Δ; matrix: store×month plan scores.
4. Trimmed At-risk + Inspect glance copy (EN/HE).
5. Tests for dashboard labels, disclosure expand, axis helper.

## Checks (actually run)

| Check | Command | Result |
|-------|---------|--------|
| Focused | ChainPlanDashboard + PlannerDeviationsDisclosure + slopeAxisFormat + PlannerPage | **14 passed** |
| tsc | `npx tsc -b` | exit 0 |

## Acceptance vs SPEC

| Criterion | Met? | Notes |
|-----------|------|-------|
| Fact / plan / Δ without Inspect | yes | period table in disclosure |
| Month labels match Slope | yes | `Jan '25` style |
| Store×month matrix | yes | ProjectionHeatmap |
| Tests | yes | |

## Risks / follow-ups

- TTS At-risk skips the Survey disclosure (`unit !== 'min'`).
- e2e smoke for new testids optional if CI covers unit only.
- M007 can drill network gap from this surface.

## Rollback

Remove `PlannerDeviationsDisclosure` from `AtRiskPanelsSection`.
