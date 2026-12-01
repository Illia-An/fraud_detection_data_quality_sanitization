# REPORT-PT001 — Remove the complete in-app Product Tour

## Status

Implementation and acceptance verification complete. E2E was not run because
the configured setup loads `.env`; this limitation is recorded below. No scope
expansion was approved or implemented.

## Checks actually run

From `web/`:

| Command | Outcome |
|---------|---------|
| `npm run test:run -- src/App.test.tsx src/pages/PlannerPage.test.tsx src/pages/TtsPlannerPage.test.tsx src/components/planner/PlannerPageShell.test.tsx` | Passed: 4 files, 26 tests. React `act(...)` warnings were emitted. |
| `npm run test:run -- src/dashboard/components/SideMenu.test.tsx` | Passed: 1 file, 3 tests, including About PoC label and icon in desktop and mobile navigation. |
| `npm run lint` | Passed. |
| `npm run build` | Passed. Vite emitted a large-chunk advisory. |
| `npm run test:run -- src/pages/SanitizationPage.test.tsx src/components/ConfigForm.test.tsx src/components/SampleDataPanel.test.tsx src/components/PipelineRunPanel.test.tsx` | Passed: 4 files, 32 tests using mocked or synthetic data. |

`git diff --check` passed. Tracked diffs for `backend/`, `docs/README.md`,
and `docs/figma/figm_res_v2.txt` were empty. Searches of `web/src` and
`web/tests` found no legacy tour key, key constant, or `localStorage.clear`
call; the only remaining tour/onboarding matches are negative UI assertions
in `web/src/App.test.tsx`. Other localStorage references concern locale.
No browser storage was inspected.

`npm run test:e2e` was **not run**. Inspection of
`web/playwright.config.ts` shows that it starts the backend; the backend
unconditionally calls `load_dotenv` on the repository `.env` in
`backend/main.py` and `backend/settings.py`. Starting that configured setup
would not satisfy the instruction not to access `.env`. The configured
fixture files, local Edge executable, and local frontend/backend dependencies
were present; `testdata/fixtures/README.md` identifies the fixtures as
synthetic. The setup also permits reuse of existing local servers. No `.env`
contents were inspected, no dependencies were installed, and no live service
was contacted. E2E is therefore recorded as not run, not as passed.

## Acceptance evidence and remaining work

- **Tour UI and implementation:** The host and feature package were removed;
  `App.test.tsx` passes negative checks for the restart control, card and
  spotlight. Active frontend search finds no tour implementation or target
  markers.
- **Legacy persistence:** The former store and E2E helper were removed.
  Active frontend searches found no old key or storage-wide clear. No code
  was added to read, modify, migrate, or delete the old entry.
- **About PoC:** The diff leaves the `InfoRoundedIcon` and `nav.about` label
  branches unchanged in `web/src/dashboard/components/MenuContent.tsx`.
  Both `SideMenu.tsx` and `SideMenuMobile.tsx` still render that shared
  component; only the tour-specific `surface` prop was removed. The App
  test and `SideMenu.test.tsx` verify the label; the latter also verifies the
  Info icon in desktop and mobile navigation. The read-only Drift Verifier
  confirmed this meets the acceptance criterion. Source inspection confirms
  the item remains without a route or click handler.
- **Primary product behavior:** The planned focused tests cover navigation,
  planner and TTS planner behavior. The additional Sanitization tests cover
  controls, scenario packs, undo, sample and result panels with mocked or
  synthetic data. These focused tests passed. E2E was not run because the
  configured setup loads `.env`; no full end-to-end result is claimed.
- **Cleanup and excluded paths:** The frontend diff removes tour-only
  markers, hooks, translations and E2E setup. No backend, other Markdown, or
  Figma implementation file was modified. The PT001 SPEC and this report
  are the only documentation changes.

## Read-only Drift Verifier

The verifier found no remaining active tour implementation, target
attributes, legacy tour-storage access or E2E helper imports, and observed
no changes to the `/documentation` or `/tts-kitchen` redirects. Its
focused follow-up confirmed the new desktop/mobile About PoC label and icon
tests meet the remaining acceptance criterion. No implementation findings remain.

## Change inventory

- Modified shell, menu, Sanitization and Planner frontend components, the
  English and Hebrew feature translations, focused tests (including desktop
  and mobile About PoC checks), and four E2E specs.
- Deleted `web/src/onboarding/`, the feature-only planner onboarding shell
  and its test, and `web/tests/e2e/dismissOnboarding.ts`.
- Updated the approved PT001 SPEC and added this report. Existing untracked
  `.github/` files were left untouched.
