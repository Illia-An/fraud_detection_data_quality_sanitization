# REPORT-D001 - Remove the in-app Documentation UI

| Field | Value |
|-------|-------|
| Spec | [SPEC-D001-remove-documentation-ui](../SPEC-D001-remove-documentation-ui.md) |
| Date | 2026-12-01 |
| Branch | `feat/remove-documentation-ui` |
| Result | **GREEN** |
| Commit | not committed |

## What was done

1. Removed the in-app Documentation page, its sidebar entry, page-header
   metadata, and UI-specific English/Hebrew navigation and header messages.
2. Updated onboarding copy so Documentation is no longer listed as a sidebar
   destination.
3. Redirected `/documentation` to `/` and added frontend regression coverage for
   the redirect, absence of the Documentation link, and remaining primary
   navigation destinations.
4. Preserved repository Markdown documentation and backend FastAPI `/docs`;
   no backend or API contract files were changed.

## Checks (actually run)

| Check | Command | Result |
|-------|---------|--------|
| App navigation and redirect tests | `cd web; npm run test:run -- src/App.test.tsx` | 4 tests passed; exit 0 |
| Frontend lint | `cd web; npm run lint` | exit 0 |
| Frontend production build | `cd web; npm run build` | exit 0; Vite reported large chunks over 500 kB |
| Diff whitespace validation | `git diff --check` | exit 0 |

The browser E2E suite was not run because a local Playwright browser was not
available; no browser or dependency was installed.

## Acceptance vs SPEC

| Criterion | Met? | Notes |
|-----------|-------|-------|
| Documentation is absent from the sidebar | yes | The shared menu no longer includes it; the App test asserts no Documentation link. |
| Former UI path is retired safely | yes | `/documentation` redirects to `/`; the App test confirms the Sanitization page renders instead. |
| UI-specific references are removed | yes | Page component, route rendering, header mapping, and navigation/header translations were removed; English and Hebrew onboarding copy was updated. The legacy redirect and regression test intentionally retain the route name. |
| Other navigation remains | yes | The App test confirms Sanitization, Planner, and TTS Planner links target `/`, `/planner`, and `/planner-tts`. |
| Repository docs and FastAPI docs are preserved | yes | No repository Markdown or backend files were changed; the existing FastAPI `/docs` configuration remains unchanged. |

## Risks / follow-ups

- The build completed successfully but reported bundle chunks above 500 kB.
- Browser E2E coverage remains unverified because no local browser was available.

## Rollback

- Restore only the D001 frontend changes from the pre-change revision if
  rollback is required. Do not reset the branch or discard unrelated work.
