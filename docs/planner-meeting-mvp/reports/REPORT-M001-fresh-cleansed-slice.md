# REPORT-M001 - Fresh cleansed slice

| Field | Value |
|-------|-------|
| Spec | [SPEC-M001](../SPEC-M001-fresh-cleansed-slice.md) |
| Date | 2026-11-22 |
| Branch | `feat/planner-meeting-mvp` |
| Result | **GREEN** |
| Commit | (this change set) |

## What was done

1. Pure helper `summarizeCleansedPanelSlice` — fingerprint + store/row/period summary from cleansed panel only.
2. `PlannerCleansedSliceBar` on Planner controls rail:
   - missing panel → warning + link to Sanitization;
   - summary of stores / rows / last fact / source period;
   - **stale** banner when `processResult` advances vs last adopted fingerprint;
   - **Refresh panel** adopts latest fingerprint, clears live Slope runtime + implied adjustments;
   - link to Sanitization for re-run.
3. Success alert after Refresh: “Run simulation to refresh Slope”.
4. i18n EN/HE keys under `planner.cleansed.*`.
5. Unit tests: helper + PlannerPage stale/refresh path.

## Checks (actually run)

| Check | Command | Result |
|-------|---------|--------|
| Focused tests | `npm run test:run -- src/components/planner/cleansedPanelSlice.test.ts src/pages/PlannerPage.test.tsx` | **10 passed** |

## Acceptance vs SPEC

| Criterion | Met? | Notes |
|-----------|------|-------|
| Facts only from cleansed panel | yes | unchanged handoff; Refresh does not invent scores |
| Explicit Refresh | yes | `planner-cleansed-refresh` |
| Blocked / missing messaging | yes | `planner-cleansed-slice-missing` |
| Lightweight parity (counts / period) | yes | summary line |
| Row-hash / MSSQL write-back | n/a | out of scope |

## Risks / follow-ups

- Refresh clears Slope sim but keeps draft plan — intentional; M003 will re-sim on fact advance.
- Auto-invalidate without button is only “stale” warning; user must click Refresh (D-M001-2 explicit).

## Rollback

Revert M001 commits; remove `PlannerCleansedSliceBar` wiring.
