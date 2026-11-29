# REPORT-M006 - Historical store allocation + linear fallback

| Field | Value |
|-------|-------|
| Spec | [SPEC-M006](../SPEC-M006-historical-allocation.md) |
| Date | 2026-11-22 |
| Branch | `feat/planner-meeting-mvp` |
| Result | **GREEN** |
| Commit | (this change set) |

## Locked choice (D-M006-3)

**Chain→store weights** use historical mean |MoM|; the **network month path** stays `trajectory_weights` (uniform / front / accel). No seasonal month reweight in this MVP.

## Formula

- `linear` → equal weight `1/n`.
- `historical` → weight ∝ mean absolute MoM over cleansed score history (≥3 points); thinner history → equal-weight share, then re-normalize to 1.
- Default mode: `historical` when the client sends history rows.

## What was done

1. `planner.historical_weights` + `allocate_plan(..., allocation_mode, store_history)`.
2. API: `params.allocation_mode`, optional `history_rows`.
3. FE: Store allocation select + panel history on Run / scenario packs.
4. Jump audit: monthly store steps still ≤ `max_monthly_improve`.

## Checks (actually run)

| Check | Command | Result |
|-------|---------|--------|
| pytest | `tests/test_historical_weights.py` + five_percent | **10 passed** |
| FE | planHistoryRows + PlannerPage | **9 passed** |
| tsc | `npx tsc -b` | exit 0 |

## Acceptance vs SPEC

| Criterion | Met? | Notes |
|-----------|------|-------|
| Toggle changes store paths | yes | fixture with ahead/flat vs behind/volatile |
| Thin history fallback | yes | no crash; equal share then renorm |
| Jump cases tested | yes | cap regression + residual notes |

## Residual jumps (not allocator bugs)

- Redistribution can still concentrate leftover network lift on stores with remaining capacity after high-weight stores hit caps — visible as a later-month step that is still ≤ `max_monthly_improve`.
- Trajectory month weights (front_loaded) intentionally uneven months — not equalized by this SPEC.

## Rollback

Force `allocation_mode=linear` in defaults; ignore `history_rows`.
