# REPORT-M007 - Network gap attribution

| Field | Value |
|-------|-------|
| Spec | [SPEC-M007](../SPEC-M007-network-gap-attribution.md) |
| Date | 2026-11-22 |
| Branch | `feat/planner-meeting-mvp` |
| Result | **GREEN** |
| Commit | (this change set) |

## Locked behaviour (D-M007-3)

Driver **Inspect** opens the same store Inspect route as At-risk (`onInspect(storeId)`). No separate highlight-only mode.

## What was done

1. Pure `networkGapDriversForMonth` — equal-weight contribution = store deviation / n; top-10 by |contribution|.
2. Clickable network Δ cells on period table → Drivers panel (empty states for no fact / on-plan).
3. Wired through `PlannerDeviationsDisclosure` + At-risk `onInspect`.

## Checks (actually run)

| Check | Command | Result |
|-------|---------|--------|
| Focused | networkGapDrivers + PlannerDeviationsDisclosure + ChainPlanDashboard | **6 passed** |
| tsc | `npx tsc -b` | exit 0 |

## Acceptance vs SPEC

| Criterion | Met? | Notes |
|-----------|------|-------|
| From network Δ, see contributing stores | yes | |
| Month contributors for selected period | yes | |
| Tests | yes | ordering + empty |

## Risks / follow-ups

- Top-N only (10). gapShare at as-of remains on At-risk rows; period drivers are month-scoped.
- M008 can narrate these drivers.

## Rollback

Remove onSelectMonth / drivers box; period table stays read-only.
