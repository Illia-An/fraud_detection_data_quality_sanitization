# SPEC-PT001 — Remove the complete in-app Product Tour

| Field | Value |
|-------|-------|
| Status | DONE |
| Scope | Complete in-app Product Tour frontend feature only |
| Depends on | — |
| Report | [REPORT-PT001-remove-product-tour.md](reports/REPORT-PT001-remove-product-tour.md) |

## Goal

Remove the complete in-app Product Tour while preserving About PoC and the
normal Sanitization, Planner, and TTS Planner behavior.

The owner approved this SPEC on 2026-12-01. Implementation and acceptance
verification are complete; the report records why E2E was not run.

## Current-state evidence

- `web/src/dashboard/DashboardLayout.tsx` mounts the feature host inside the
  shared dashboard layout.
- `web/src/dashboard/components/MenuContent.tsx` renders a
  `nav-restart-tour` control with a Tour icon and restart handler.
- `web/src/onboarding/OnboardingHost.tsx` renders the card and spotlight,
  resolves route and target anchors, and can navigate among `/`,
  `/planner`, and `/planner-tts`.
- `web/src/onboarding/onboardingStore.ts` currently reads and writes the
  legacy Product Tour localStorage entry.
- `web/src/onboarding/tourConfig.ts` defines the stable feature identity,
  version, step IDs, route transitions, and target anchors.
- `web/src/i18n/messages/en.ts` and `web/src/i18n/messages/he.ts` contain
  the English and Hebrew navigation and step copy.
- `web/src/App.test.tsx` currently includes reset/import coverage for the
  feature and navigation assertions.
- `web/tests/e2e/dismissOnboarding.ts` writes the legacy localStorage entry
  to keep E2E flows unobstructed; the Sanitization, Planner, and TTS Planner
  E2E specs import that helper.
- Sanitization, Planner, and TTS Planner source pages contain
  feature-only layout, target, and state-driving hooks that must be removed
  without changing their normal product behavior.
- `docs/figma/figm_res_v2.txt` mentions Product Tour and About PoC near
  support items, with Documentation nearby in the primary item order; that
  file is explicitly excluded from this change.

## Locked scope and decisions

| ID | Decision |
|----|----------|
| D-PT001-1 | Remove the complete in-app Product Tour: host, card, spotlight, step configuration, state/persistence implementation, restart control, analytics, translations/copy, target resolution, and feature-only tests/helpers. |
| D-PT001-2 | Preserve the About PoC item, icon, and label as currently presented in desktop and mobile navigation. Do not add a route or new behavior, or replace it with the removed feature. |
| D-PT001-3 | Preserve normal Sanitization, Planner, and TTS Planner routes, navigation entries, page behavior, controls, and data operations. |
| D-PT001-4 | Leave the existing legacy Product Tour localStorage entry and any data under it unused after removal: implementation and test code must not read, write, or clear it. |
| D-PT001-5 | Preserve existing repository Markdown documentation and backend documentation sources and runtime behavior. Do not modify other Markdown docs or backend routes/APIs. |
| D-PT001-6 | Keep `docs/figma/figm_res_v2.txt` out of scope. Do not update, rename, or rewrite its Product Tour mention, and preserve its nearby Documentation mention. |
| D-PT001-7 | Do not change the existing `/documentation` redirect or `/tts-kitchen` redirect unless the owner separately approves that as a different removal. |

## In scope

### Frontend shell and feature implementation

- Remove the feature host import and render from
  `web/src/dashboard/DashboardLayout.tsx`.
- Remove the restart control, icon, store hook, and feature-specific
  navigation attributes from `web/src/dashboard/components/MenuContent.tsx`.
- Remove the tour-targeting `surface` prop from `MenuContent` and its desktop
  and mobile callers in `web/src/dashboard/components/SideMenu.tsx` and
  `web/src/dashboard/components/SideMenuMobile.tsx`.
- Remove the feature package under `web/src/onboarding/`, including its host,
  card, spotlight, store, configuration, eligibility, target resolution,
  analytics, exports, and tests.
- Remove feature-only imports and state references from
  `web/src/App.test.tsx`.

### Sanitization and planners

- Remove feature state imports and conditional layout behavior from
  `web/src/pages/SanitizationPage.tsx`.
- Remove feature state imports, layout hooks, and conditional behavior from
  `web/src/pages/PlannerPage.tsx` and
  `web/src/pages/TtsPlannerPage.tsx`.
- Remove feature-only target attributes and props from:
  - `web/src/components/ConfigForm.tsx`
  - `web/src/components/SampleDataPanel.tsx`
  - `web/src/components/PipelineRunPanel.tsx`
  - `web/src/components/planner/AtRiskExceptionPanel.tsx`
  - `web/src/components/planner/AtRiskPanelsSection.tsx`
  - `web/src/components/planner/PlannerAtRiskDock.tsx`
  - `web/src/components/planner/PlannerPageShell.test.tsx`
  - `web/src/components/planner/usePlannerOnboardingShell.ts`
  - `web/src/components/planner/usePlannerOnboardingShell.test.ts`
- Remove any feature-only shell helpers, test-only state setup, and comments
  that become dead code, without removing normal page or planner behavior.

### Translations, tests, and E2E support

- Remove the English and Hebrew feature navigation and step copy from
  `web/src/i18n/messages/en.ts` and `web/src/i18n/messages/he.ts`.
- Update focused frontend tests to prove the navigation control is absent,
  no feature UI renders, and Sanitization, Planner, and TTS Planner remain
  usable. Verify the About PoC label and icon remain in desktop and mobile
  navigation.
- Remove `web/tests/e2e/dismissOnboarding.ts` and remove all imports from
  `web/tests/e2e/sanitization.spec.ts`,
  `web/tests/e2e/sanitization-snapshot.spec.ts`,
  `web/tests/e2e/planner.spec.ts`, and
  `web/tests/e2e/tts-planner.spec.ts`. Do not add legacy storage setup as
  replacement behavior.

## Out of scope

- Removing or changing About PoC.
- Removing or changing normal Sanitization, Planner, TTS Planner, or their
  API/data behavior.
- Removing or redirecting any route other than the feature itself.
- Modifying existing repository Markdown docs other than this PT001 SPEC,
  backend routes/APIs, FastAPI documentation, or other backend
  implementation.
- Updating `docs/README.md`, repository UML files, Figma files, reports,
  translations for non-feature content, or runtime configuration.
- Updating `docs/figma/figm_res_v2.txt`, including its Product Tour or nearby
  Documentation mention.
- Reading, writing, clearing, migrating, or deleting the legacy Product Tour
  localStorage entry or any data stored under it.
- Adding a new route, externally visible contract, storage key, or migration.

## Acceptance criteria

| Criterion | Expected evidence |
|-----------|-------------------|
| Feature UI is absent | The sidebar/menu has no restart control and no card or spotlight can render on any route. |
| Feature implementation is removed | No active host, store, step configuration, target resolver, analytics, or card/overlay package remains. |
| Legacy persistence is untouched | A search confirms no implementation or test code accesses the legacy Product Tour localStorage entry after removal; no code clears, migrates, or otherwise changes its stored data. |
| About PoC is preserved | Focused desktop and mobile navigation tests confirm its current icon and label remain; no new route or behavior is added. |
| Primary product behavior remains | Sanitization, Planner, and TTS Planner routes and navigation remain available and their normal actions continue to work. |
| Target cleanup is complete | Feature-only attributes, conditional page behavior, UI copy, imports, tests, and E2E helper setup are removed without unrelated page changes. |
| Documentation is unaffected | Repository Markdown and backend docs/routes/API implementations remain unchanged. |
| Figma evidence is untouched | `docs/figma/figm_res_v2.txt` is unchanged, including its nearby Documentation content. |

## Affected frontend paths

### Modify

- `web/src/App.test.tsx`
- `web/src/dashboard/DashboardLayout.tsx`
- `web/src/dashboard/components/MenuContent.tsx`
- `web/src/dashboard/components/SideMenu.tsx`
- `web/src/dashboard/components/SideMenu.test.tsx`
- `web/src/dashboard/components/SideMenuMobile.tsx`
- `web/src/i18n/messages/en.ts`
- `web/src/i18n/messages/he.ts`
- `web/src/pages/SanitizationPage.tsx`
- `web/src/pages/PlannerPage.tsx`
- `web/src/pages/TtsPlannerPage.tsx`
- `web/src/components/ConfigForm.tsx`
- `web/src/components/SampleDataPanel.tsx`
- `web/src/components/PipelineRunPanel.tsx`
- `web/src/components/planner/AtRiskExceptionPanel.tsx`
- `web/src/components/planner/AtRiskPanelsSection.tsx`
- `web/src/components/planner/PlannerAtRiskDock.tsx`
- `web/src/components/planner/PlannerPageShell.test.tsx`
- `web/src/components/planner/usePlannerOnboardingShell.ts`
- `web/src/components/planner/usePlannerOnboardingShell.test.ts`
- `web/tests/e2e/sanitization.spec.ts`
- `web/tests/e2e/sanitization-snapshot.spec.ts`
- `web/tests/e2e/planner.spec.ts`
- `web/tests/e2e/tts-planner.spec.ts`

### Delete

- `web/src/onboarding/OnboardingHost.test.tsx`
- `web/src/onboarding/OnboardingHost.tsx`
- `web/src/onboarding/SpotlightOverlay.tsx`
- `web/src/onboarding/TourCard.tsx`
- `web/src/onboarding/analytics.ts`
- `web/src/onboarding/eligibility.test.ts`
- `web/src/onboarding/eligibility.ts`
- `web/src/onboarding/index.ts`
- `web/src/onboarding/onboardingStore.test.ts`
- `web/src/onboarding/onboardingStore.ts`
- `web/src/onboarding/resolveTarget.test.ts`
- `web/src/onboarding/resolveTarget.ts`
- `web/src/onboarding/tourConfig.test.ts`
- `web/src/onboarding/tourConfig.ts`
- `web/tests/e2e/dismissOnboarding.ts`

No backend or non-frontend path is part of implementation scope.

## Planned verification

The following checks are planned for implementation. They describe commands
from `web/package.json` and have not yet been run.

Run from the `web` directory:

```powershell
npm run test:run -- src/App.test.tsx src/pages/PlannerPage.test.tsx src/pages/TtsPlannerPage.test.tsx src/components/planner/PlannerPageShell.test.tsx
npm run lint
npm run build
npm run test:e2e
```

Run `npm run test:e2e` only if local Playwright prerequisites are available.
The approved SPEC authorizes implementation and verification within the
defined scope.

Planned final checks should also inspect the diff and search active frontend
code for the restart control, feature imports, feature copy, target
attributes, and legacy Product Tour storage access. No implementation or test
code may read, write, or clear the legacy entry after removal.

## SDD/report workflow

- The owner approved this SPEC on 2026-12-01, including the complete removal
  scope, preservation requirements, affected-file inventory, and acceptance
  criteria.
- If scope, filtering, or externally observable behavior changes, obtain
  owner approval before implementation.
- Implementation and verification belong to their separate implementation
  roles; this SPEC owns scope and acceptance only.
- After approved implementation, create a separate report at
  `docs/product-tour-removal/reports/REPORT-PT001-remove-product-tour.md`.
- Record commands actually run, pass/fail evidence, and the final diff
  scope in that report; do not claim checks in this SPEC.
- Link the report from this SPEC and change status to `DONE` only after all
  acceptance criteria have passing evidence in the report.
- The report records completed checks and remaining evidence; status remains
  non-DONE until all acceptance criteria have passing evidence.

## Owner approval

- The locked requirement is to leave legacy tour storage untouched; no live
  browser-storage review or migration is part of PT001.

Per the approved scope, `docs/README.md` remains unchanged.

## Risks and rollback

- Removing the host and state may expose stale imports or target-handling
  code; focused compilation and tests must catch those before completion.
- Removing feature-only layout state could alter the rail or At-risk panel
  expansion behavior if normal page behavior is not separated carefully.
- If acceptance evidence fails, restore only the approved PT001
  implementation changes from the pre-change revision. Do not reset unrelated
  work or change About PoC, other navigation, backend code, repository
  documentation, or Figma evidence.
