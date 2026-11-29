# REPORT-M002 - Planning year UX

| Field | Value |
|-------|-------|
| Spec | [SPEC-M002](../SPEC-M002-planning-year-ux.md) |
| Date | 2026-11-22 |
| Branch | `feat/planner-meeting-mvp` |
| Result | **GREEN** |
| Commit | (this change set) |

## What was done

1. Pure helpers `planningYear.ts`: available years, default year, last fact ≤ Dec(year), `cumulative_start = { planningYear, 1 }`.
2. Planner controls: primary **Planning year** select; hint shows derived last fact.
3. **Reference month** demoted to Advanced (optional override for legacy equal-mean Run).
4. Save / Slope simulation payloads: `planning_year` + `cumulative_start` from selected year (no hardcoded 2025-01).
5. Default Run reference syncs to last fact for the planning year.
6. i18n EN/HE; unit tests updated.

## Locked choice recorded (D-M002-4)

`cumulative_start` = **January of the selected planning year** (`cumulativeStartForPlanningYear`).

## Checks (actually run)

| Check | Command | Result |
|-------|---------|--------|
| Focused tests | `npm run test:run -- planningYear.test.ts PlannerPage.test.tsx` | **11 passed** |
| tsc | `npx tsc -b` | exit 0 |

## Acceptance vs SPEC

| Criterion | Met? | Notes |
|-----------|------|-------|
| Run without mandatory reference month in primary UI | yes | Advanced only |
| Save/Sim cumulative_start from planning year | yes | Jan of year |
| Horizon end Dec(planning year) | yes | sim `planning_year` field; Slope engine uses Dec |
| Tests | yes | |

## Risks / follow-ups

- TTS Planner unchanged (Survey-only).
- Inspect `/simulation/adjust` may still send older cumulative_start — follow-up if needed.
- M003 should re-sim when planning year / facts change after Refresh.

## Rollback

Restore primary Reference month control and `cumulative_start: {2025,1}`.
