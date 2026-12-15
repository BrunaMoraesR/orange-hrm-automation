# GitHub Copilot instructions

## Repository policy

- Read `docs/ia/DOCTRINE.md` completely before each task. It is the canonical source for scope, security, protected tests, Playwright architecture, and Git safety.
- The current application scope is the OrangeHRM demo Dashboard after login. Keep UI test cases on that page; login is shared setup, not a separate tested flow.
- Use `docs/ia/PROJECT_PROFILE_TEMPLATE.md` for project-specific conventions that need to be recorded.
- Preserve unrelated worktree changes. Do not commit, push, merge, or modify GitHub resources unless explicitly authorized.

## Build, test, and lint commands

Install locked dependencies and browser engines:

```sh
npm ci
npx playwright install chromium firefox webkit
```

Run all tests or only the Dashboard suite:

```sh
npm test
npm run test:dashboard
npm run test:dashboard -- --grep "validates all Dashboard card titles"
npm run test:dashboard -- --project=edge
```

The Playwright configuration runs every case in Chromium, Firefox, WebKit, and Microsoft Edge (`msedge`). Edge must be installed on the host; the GitHub Actions workflow uses `windows-latest`, where the branded Edge channel is available. CI reads `ORANGEHRM_BASE_URL`, `ORANGEHRM_USERNAME`, and `ORANGEHRM_PASSWORD` from repository secrets. There are currently no lint or typecheck scripts.

## Architecture and conventions

- `playwright.config.ts` loads `.env`, validates `ORANGEHRM_BASE_URL`, and defines the four browser projects. `.env` is ignored; keep actual credentials there and use placeholders in `.env.example`.
- `pages/LoginPage.ts` owns login locators/actions; `utils/auth.ts` exports the shared login helper used in each Dashboard test's `beforeEach`.
- `pages/DashboardPage.ts` owns Dashboard locators and the union of observed widget titles. The single Dashboard spec is `tests/Web/dashboard.spec.ts`; it checks all observed card titles in one test, with assertions in the spec.
- Every test attaches a full-page PNG screenshot as `dashboard-evidence` to the HTML report, including on assertion failures when the page remains capturable.
- Derive assertions only from the provided OrangeHRM demo and observed Dashboard UI. Current visible widgets include Time at Work, My Actions, Quick Launch, Buzz Latest Posts, Employees on Leave Today, and employee distributions by Sub Unit and Location. Do not add assertions for other modules or invent dynamic content.
- Dashboard checks are read-only. Keep credentials and sensitive values out of source, logs, screenshots, and reports.
