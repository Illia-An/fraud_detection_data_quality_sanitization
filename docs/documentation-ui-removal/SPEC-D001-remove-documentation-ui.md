# SPEC-D001 — Remove the in-app Documentation UI

| Field | Value |
|-------|-------|
| Status | DONE |
| Scope | In-app Documentation section only |
| Depends on | — |
| Report | [REPORT-D001-remove-documentation-ui](reports/REPORT-D001-remove-documentation-ui.md) |

## Goal

Remove the Documentation page from the React application while preserving the
repository's Markdown documentation and the backend FastAPI `/docs` endpoint.

## Current state

- The sidebar contains a Documentation link to `/documentation`.
- `web/src/App.tsx` renders `DocumentationPage` at `/documentation`.
- The page contains product and pipeline guidance, links to repository research
  reports, local setup information, and a link to FastAPI `/docs`.
- `DashboardHeader` has Documentation-specific title and subtitle keys.
- English and Hebrew UI messages include Documentation navigation/header text
  and onboarding copy referring to the Documentation item.
- `web/src/App.test.tsx` currently asserts that the Documentation link exists.

## Locked scope and decisions

| ID | Decision |
|----|----------|
| D-D001-1 | Remove the in-app Documentation page, sidebar entry, page-header metadata, and UI-specific translations/copy. |
| D-D001-2 | Requests to the former frontend path `/documentation` redirect to `/` using replacement navigation. |
| D-D001-3 | Preserve repository Markdown documentation and files under `docs/`. Do not delete or rewrite repository documentation as part of this SPEC. |
| D-D001-4 | Preserve the backend FastAPI `/docs` endpoint and OpenAPI behavior. Do not change backend routes or API contracts. |
| D-D001-5 | Preserve the Sanitization, Planner, and TTS Planner navigation entries and their existing behavior. |

## In scope

- Remove the `DocumentationPage` import and route from `web/src/App.tsx`;
  register a redirect from `/documentation` to `/`.
- Remove the Documentation item and its icon import from the shared sidebar
  content used by desktop and mobile navigation.
- Remove the Documentation header mapping from `DashboardHeader`.
- Delete the standalone `web/src/pages/DocumentationPage.tsx`.
- Remove English and Hebrew Documentation navigation/header messages and
  update onboarding copy that lists Documentation as a sidebar destination.
- Update focused frontend tests to assert that the Documentation link is absent,
  `/documentation` redirects to `/`, and the other primary navigation entries
  remain available.

## Out of scope

- Deleting, renaming, or rewriting repository Markdown files or the `docs/`
  directory.
- Disabling, changing, or relocating FastAPI `/docs` or its OpenAPI schema.
- Changing backend routes, API contracts, authentication, or data behavior.
- Removing the Sanitization, Planner, or TTS Planner pages or navigation.
- Redesigning the sidebar, onboarding flow, or unrelated About/tour controls.

## Acceptance criteria

| Criterion | Expected evidence |
|-----------|-------------------|
| Documentation is absent from the sidebar | Frontend test confirms no Documentation navigation link is rendered. |
| Former UI path is retired safely | Frontend test confirms `/documentation` redirects to `/` and the Documentation page is not rendered. |
| UI-specific references are removed | No active React route, page component, header metadata, or Documentation navigation/header translation remains; onboarding no longer presents Documentation as a sidebar destination. |
| Other navigation remains | Frontend test confirms Sanitization, Planner, and TTS Planner navigation links remain available. |
| Repository docs and FastAPI docs are preserved | No repository Markdown documentation or backend `/docs`/OpenAPI implementation is changed. |

## Affected files

### Modify

- `web/src/App.tsx`
- `web/src/App.test.tsx`
- `web/src/dashboard/components/MenuContent.tsx`
- `web/src/dashboard/components/DashboardHeader.tsx`
- `web/src/i18n/messages/en.ts`
- `web/src/i18n/messages/he.ts`

### Delete

- `web/src/pages/DocumentationPage.tsx`

## Verification

Run from the `web` directory:

```powershell
npm run test:run -- src/App.test.tsx
npm run lint
npm run build
```

Also run the browser E2E suite if its local Playwright prerequisites are
available:

```powershell
npm run test:e2e
```

Inspect the final diff to confirm repository Markdown files and backend FastAPI
`/docs`/OpenAPI implementation are untouched.

## Risks and rollback

- Removing the page also removes its in-app overview, setup guidance, research
  report references, and convenience link to FastAPI `/docs`. Repository
  Markdown documentation and the backend endpoint remain available separately.
- If an acceptance criterion fails, restore only the D001 frontend changes from
  the pre-change revision. Do not reset the branch or discard unrelated work.
