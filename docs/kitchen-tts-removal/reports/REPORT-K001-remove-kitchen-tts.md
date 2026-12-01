# REPORT-K001 - Remove Kitchen TTS

| Field | Value |
|-------|-------|
| Spec | [SPEC-K001-remove-kitchen-tts](../SPEC-K001-remove-kitchen-tts.md) |
| Date | 2026-12-01 |
| Branch | `experiment/copilot-workflow` |
| Result | **YELLOW** |
| Commit | not committed |

## What was done

1. Removed Kitchen TTS backend routes, query/service/schema modules, aggregation package, frontend page/components/API wiring, navigation, translations, and Kitchen-only configuration.
2. Kept TTS Planner and TTS KPI/AP routes, settings, schemas, and UI flows.
3. Added regression checks for the removed API route/OpenAPI schema and the former frontend route redirect; updated the critical contract manifest and active product documentation.
4. No `.env` was read or modified; no database, snapshot, or external service was accessed.

## Checks (actually run)

| Check | Command | Result |
|-------|---------|--------|
| Kitchen API removal and OpenAPI contract | `uv run --no-sync pytest --no-cov tests/test_openapi_zod_contract.py tests/test_kitchen_removal.py -q` | 3 passed; exit 0 |
| TTS KPI/AP and Planner logic | `uv run --no-sync pytest --no-cov tests/test_tts_kpi_ap.py tests/test_planner_tts.py -q` | 14 passed; exit 0 |
| TTS Planner API | `uv run --no-sync pytest --no-cov tests/test_plans_tts_api.py -q` | 2 passed; exit 0 |
| Frontend lint | `cd web; npm run lint` | exit 0 |
| Frontend focused regressions | `cd web; npm run test:run -- src/App.test.tsx src/pages/TtsPlannerPage.test.tsx src/schemas/criticalContract.test.ts` | 3 files, 15 tests passed; exit 0 |
| Frontend production build | `cd web; npm run build` | exit 0; Vite reported existing large-chunk warnings |
| Diff whitespace validation | `git diff --check` | exit 0 |

The focused backend command without `--no-cov` was also tried:
`uv run --no-sync pytest tests/test_openapi_zod_contract.py tests/test_kitchen_removal.py -q`.
It ran 3 tests successfully but exited 1 because repository coverage configuration
requires 80% and the focused selection measured 41%. The rerun above disabled only
the coverage gate. Backend tests emitted a Starlette/httpx deprecation warning;
the frontend test output included jsdom navigation warnings, but the selected
tests passed.

The full backend suite and browser E2E suite were not run; their test execution
was not established to be limited to local synthetic fixtures.

## Acceptance vs SPEC

| Criterion | Met? | Notes |
|-----------|-------|-------|
| Kitchen API is removed | yes | Regression test checks 404, missing OpenAPI path, and missing response schema. |
| Kitchen UI is removed | yes | Focused `App.test.tsx` checks no menu link and redirect from `/tts-kitchen` to `/`. |
| Kitchen implementation is removed | yes | Runtime implementation modules and UI components are removed; remaining runtime references are the redirect and regression test. |
| Kitchen-only wiring is removed | yes | Kitchen-only settings, engine seam, and package registration are removed; shared database settings remain. |
| TTS Planner and TTS KPI/AP are preserved | yes | Planner API/logic and KPI/AP tests pass; Planner UI tests pass; critical OpenAPI contract checks pass. |
| Contracts and active docs agree | no | Active product docs and OpenAPI manifest were updated. However, the pre-existing untracked root UML documents still describe Kitchen as a current component/data source. Their archival status is unclear, and the SPEC excludes editing them without separate owner approval. |
| Data is untouched | yes | No migration, database write, snapshot deletion, or `.env` access was performed. |

## Risks / follow-ups

- Resolve whether the pre-existing root UML documents are archival or should be updated. They were left untouched because K001 explicitly excludes them without separate approval.
- Since that documentation criterion is unresolved, the SPEC remains **Approved — implementation in progress** and is not marked DONE.
- Confirm external consumers of the removed API before rollout.
- Full backend and browser E2E suites remain unverified.

## Rollback

- No commit or destructive rollback was performed. If rollback is needed, restore only the K001 implementation changes after owner direction; preserve all pre-existing untracked files. No database rollback is applicable.
