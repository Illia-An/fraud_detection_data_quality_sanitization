# REPORT-M003 - Re-sim after facts

| Field | Value |
|-------|-------|
| Spec | [SPEC-M003](../SPEC-M003-resim-after-facts.md) |
| Date | 2026-11-22 |
| Branch | `feat/planner-meeting-mvp` |
| Result | **GREEN** |
| Commit | (this change set) |

## What was done

1. Pure helpers `resimAfterFacts.ts`: `resolveResimAsOf`, `canResimulateSlope` (requires plan context + panel facts).
2. **Re-simulate Slope** button on cleansed slice bar (pending spinner, disabled when cold).
3. **Refresh panel** with prior Run/Save context → calls `POST /simulation` with current facts, `planning_year`, `cumulative_start`, and `active_plan_version_id`.
4. Cold Refresh (no draft/sim) → clears Slope runtime + `need_run` tip (no thrash on `/simulation`).
5. Alerts: resim ok / failed / need_run; existing success path after announce.
6. Tests for helpers + PlannerPage refresh-without-context path.

## Checks (actually run)

| Check | Command | Result |
|-------|---------|--------|
| Focused | `npm run test:run -- resimAfterFacts.test.ts PlannerPage.test.tsx` | **10 passed** |
| tsc | `npx tsc -b` | exit 0 |

## Acceptance vs SPEC

| Criterion | Met? | Notes |
|-----------|------|-------|
| Re-sim after Refresh when context exists | yes | announce path |
| Explicit Re-simulate | yes | `planner-resimulate` |
| Active plan version preserved | yes | passed through to mutation |
| No keystroke thrash | yes | only Refresh / button |
| Tests | yes | |

## Risks / follow-ups

- Full “spine advances” e2e needs API; unit path covers gate + UX.
- M004 will surface version list so active_plan_version_id is user-visible.

## Rollback

Remove Re-simulate wiring; restore Refresh-only clear runtime.
