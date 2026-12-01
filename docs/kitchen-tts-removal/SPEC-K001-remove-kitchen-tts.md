# SPEC-K001 — Remove Kitchen TTS

| Field | Value |
|-------|-------|
| Status | Approved — implementation in progress |
| Scope | Kitchen TTS only |
| Depends on | — |
| Report | `reports/REPORT-K001-remove-kitchen-tts.md` after implementation and verification |

## Goal

Remove the Kitchen TTS feature from the frontend and backend. Keep the separate
TTS Planner and TTS KPI/AP functionality unchanged.

## Current state

Kitchen TTS has a frontend route at `/tts-kitchen`, a navigation entry, a
before/after API endpoint at `/api/v1/tts-kitchen/before-after`, separate
backend aggregation and response modules, and dedicated tests. It uses
Kitchen-specific `TTS_VIEW` / `TTS_DATABASE_URL` settings. TTS Planner and
TTS KPI/AP use separate routes and `TTS_KPI_*` settings.

## Locked scope and decisions

| ID | Decision |
|----|----------|
| D-K001-1 | Remove Kitchen TTS only. Preserve TTS Planner and TTS KPI/AP code, routes, settings, tests, and user flows. |
| D-K001-2 | Remove `/api/v1/tts-kitchen/before-after`; requests to the removed API route return 404, and the route/response schema are absent from OpenAPI. This is an intentional API breaking change. |
| D-K001-3 | Remove the `/tts-kitchen` frontend route and navigation entry. Visiting the former path redirects to `/` and never renders Kitchen TTS content. |
| D-K001-4 | Remove Kitchen-only code, tests, package registration, translations, and configuration examples. Preserve shared database settings and all `TTS_KPI_*` configuration. |
| D-K001-5 | Do not change or delete the external SQL view, source database objects, snapshots, or data. No database migration is required. |
| D-K001-6 | Do not read or modify the developer's local `.env`. Remove Kitchen-only variables from `.env.example` only. |
| D-K001-7 | Preserve historical references where they are clearly archival. Update active product/help/onboarding text so it no longer presents Kitchen TTS as an available or planned feature. |

## In scope

### Backend and configuration

- Stop registering and remove the Kitchen TTS API router.
- Remove the Kitchen query, service, and response-schema modules.
- Remove the pure Kitchen aggregation package.
- Remove the Kitchen-only `TTS_VIEW`, `TTS_DATABASE_URL`, and `get_tts_engine`
  configuration seam while preserving general `DATABASE_URL` behavior.
- Remove `src/tts_kitchen` from the Hatch wheel package list.
- Remove the Kitchen endpoint/schema entry from
  `contracts/critical-response-keys.json`.
- Remove Kitchen-only environment examples from `.env.example`.

### Frontend

- Remove the Kitchen page, route, navigation item, header metadata, and
  per-route controls state.
- Remove Kitchen API client, hook, Zod schema, and UI components.
- Remove Kitchen-specific English and Hebrew translations.
- Remove Kitchen from onboarding descriptions. Keep the TTS Planner tour and
  revise any TTS Planner copy that refers to Kitchen so it describes its AP
  data source without depending on Kitchen.
- Redirect the former `/tts-kitchen` path to `/`.

### Tests and documentation

- Remove tests that exercise the removed Kitchen implementation.
- Add regression coverage proving that the backend route is absent and the
  frontend no longer exposes the feature.
- Preserve and run relevant TTS Planner and TTS KPI/AP tests.
- Remove Kitchen from the critical OpenAPI/Zod contract checks.
- Update active documentation/indexes that present Kitchen TTS as part of the
  product.
- Record implementation and actually-run checks in
  `reports/REPORT-K001-remove-kitchen-tts.md`, following
  `docs/planner-meeting-mvp/reports/README.md`.

## Out of scope

- Removing TTS Planner or TTS KPI/AP.
- Changing any remaining API request/response contract.
- Deleting or altering SQL Server views, database tables, SQLite snapshots, or
  other source data.
- Modifying `.env`, connecting to a live database, or calling external services.
- Editing currently untracked root UML files without separate owner approval.

## Acceptance criteria

| Criterion | Expected evidence |
|-----------|-------------------|
| Kitchen API is removed | A request to `/api/v1/tts-kitchen/before-after` returns 404; the path and its response schema are absent from OpenAPI. |
| Kitchen UI is removed | No navigation link or Kitchen page is rendered; `/tts-kitchen` redirects to `/`. |
| Kitchen implementation is removed | No active Kitchen router, service, query, schema, aggregation package, or frontend component/API implementation remains. |
| Kitchen-only wiring is removed | No Kitchen package registration or Kitchen-only `TTS_VIEW` / `TTS_DATABASE_URL` / `get_tts_engine` configuration remains. |
| TTS Planner and TTS KPI/AP are preserved | Their routes, schemas, `TTS_KPI_*` settings, and relevant tests remain; targeted tests pass. |
| Contracts and active docs agree | Critical OpenAPI/Zod manifest and active product documentation no longer describe Kitchen TTS. |
| Data is untouched | No migration, source database write, snapshot deletion, or `.env` edit is performed. |

## Affected files

### Modify

- `backend/routers/__init__.py`
- `db/config.py`
- `db/connection.py`
- `pyproject.toml`
- `.env.example`
- `contracts/critical-response-keys.json`
- `docs/README.md`
- `docs/figma/figm_res_v2.txt`
- `web/src/App.tsx`
- `web/src/api/client.ts`
- `web/src/api/hooks.ts`
- `web/src/dashboard/components/DashboardHeader.tsx`
- `web/src/dashboard/components/MenuContent.tsx`
- `web/src/i18n/messages/en.ts`
- `web/src/i18n/messages/he.ts`
- `web/src/pages/TtsPlannerPage.test.tsx`
- `web/src/schemas/criticalContract.test.ts`
- `web/src/store/uiStore.ts`
- `web/src/App.test.tsx`
- Add a focused backend removal regression test, e.g.
  `tests/test_kitchen_removal.py`.

### Delete

- `backend/routers/tts_kitchen.py`
- `backend/tts_kitchen_queries.py`
- `backend/tts_kitchen_schemas.py`
- `backend/tts_kitchen_service.py`
- `src/tts_kitchen/__init__.py`
- `src/tts_kitchen/fold.py`
- `src/tts_kitchen/report.py`
- `tests/test_tts_kitchen_api.py`
- `tests/test_tts_kitchen_fold.py`
- `tests/test_tts_kitchen_queries.py`
- `tests/test_tts_kitchen_report.py`
- `web/src/pages/TtsKitchenPage.tsx`
- `web/src/pages/TtsKitchenPage.test.tsx`
- `web/src/schemas/ttsKitchen.ts`
- `web/src/components/ttsKitchen/KitchenCodeTable.tsx`
- `web/src/components/ttsKitchen/KitchenImpactChart.tsx`
- `web/src/components/ttsKitchen/KitchenKpiCards.tsx`
- `web/src/components/ttsKitchen/KitchenMeanChart.tsx`
- `web/src/components/ttsKitchen/KitchenStepsTable.tsx`
- `web/src/components/ttsKitchen/KitchenStoreInspectDialog.tsx`
- `web/src/components/ttsKitchen/kitchenChartData.ts`
- `web/src/components/ttsKitchen/kitchenChartData.test.ts`
- `web/tests/e2e/tts-kitchen.spec.ts`

## Execution plan

1. **Preflight:** inspect the working tree and confirm the applicable files
   still match this SPEC. Identify any external consumers of the API route
   before deployment; do not inspect `.env` or connect to live services.
2. **Backend contract and wiring:** remove the router registration, endpoint,
   response contract, Kitchen-only data access configuration, and critical
   contract entry. Add a regression test for 404 and OpenAPI absence.
   **Verify:** run the focused backend removal and OpenAPI contract tests.
3. **Frontend route and callers:** remove the route, navigation, page, API
   caller/hook/schema, components, and Kitchen-specific state. Add tests for
   the absent navigation entry and old-path redirect.
   **Verify:** run focused frontend tests, including TTS Planner tests.
4. **Cleanup:** delete Kitchen-only implementation tests, update translations,
   environment example, package registration, contract manifest, and active
   documentation. Do not edit `.env`, source databases, snapshots, or
   untracked UML files.
   **Verify:** search active runtime/config/docs for stale Kitchen references
   and confirm remaining TTS code is only Planner/KPI/AP.
5. **Final checks:** run the safe CI-equivalent checks below and write the
   K001 report with commands actually run. Mark this SPEC `DONE` only after
   all acceptance criteria pass and the report is linked.

## Verification commands

First inspect the test setup and ensure these commands use only local,
synthetic/sanitized fixtures. Do not run any test configuration that might
contact live databases or external services.

```powershell
uv run pytest tests/test_openapi_zod_contract.py tests/test_kitchen_removal.py -q
uv run pytest tests/ -v
cd web
npm run lint
npm run test:run
npm run build
npm run test:e2e
```

The full checks are not a substitute for the explicit absence assertions:
verify the removed API returns 404, OpenAPI excludes it, the old frontend path
redirects, and TTS Planner/KPI functionality remains covered.

## Risks and rollback

- Existing external clients may depend on the removed API and will receive
  404. Confirm consumers before rollout.
- TTS Planner shares the broad TTS domain but not the Kitchen implementation.
  Keep its routes, `TTS_KPI_*` settings, and tests; review the final diff for
  accidental deletions.
- If an acceptance check fails, do not mark the SPEC `DONE`. Revert only the
  K001 implementation changes or restore the affected Kitchen files from the
  pre-change revision. No database or snapshot rollback is needed.
