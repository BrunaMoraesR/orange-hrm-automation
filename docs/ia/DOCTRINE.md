# Governance for Playwright Automation

This is the repository's vendor-independent source of truth for AI agents, contributors, and automation. Read it completely at the beginning of each task and before changing code, tests, configuration, generated data, or Git state. Assistant-specific instruction files must reference this doctrine rather than create conflicting rules.

## 1. Repository structure

Use the project's existing conventions and Playwright configuration. Common locations include:

- `tests/`: Playwright specifications.
- `pages/`: Page Objects for browser UI workflows.
- `fixtures/`: typed fixtures and shared setup/teardown.
- `api/`: API clients and API-specific helpers.
- `data/`: typed static or generated test data.
- `utils/`: small reusable helpers that do not belong to a Page Object or API client.
- `docs/`: business rules, API contracts, and repository governance.
- `.github/workflows/`: CI and validation workflows.

Do not create directories or files merely to match this list. Add a layer only when needed.

## 2. Scope and source evidence

Before deriving or implementing scenarios from an application, website, repository, or OpenAPI specification:

1. Confirm whether the requested boundary is the whole application/specification or one named flow.
2. For a flow, inspect only that flow and its direct dependencies; do not expand into adjacent features.
3. Use supplied or authorized sources. Distinguish observed facts from assumptions and unsupported behavior.
4. Do not invent API operations, response contracts, or UI behavior.
5. If the boundary or evidence is unclear, stop and clarify before exploring or generating scenarios.

## 3. Architecture

### Browser UI

- Use Page Object Model for browser workflows. A Page Object owns locators and user actions for one page or coherent component.
- Tests describe setup, scenarios, and expected results; avoid duplicating locator strategies.
- Keep assertions in tests unless a reusable assertion is part of the component contract.
- Use typed fixtures for shared dependencies, setup, and reliable teardown.

### APIs

- Keep API tests in Node; do not use a browser, `page`, or Playwright's browser-oriented request fixture for API calls.
- In TypeScript projects, organize substantial API code by resource and DDD boundaries: domain contracts/ports and validators, application use cases, and infrastructure HTTP adapters.
- Keep interfaces separate from runtime validators. Put genuinely reusable parsing and query formatting in utilities.
- Derive response contracts from the applicable OpenAPI operation and status. Validate status/body pairs at runtime and explicitly reject undocumented or incompatible responses. A TypeScript or Axios generic alone is not runtime validation.
- Use the project's approved HTTP client and configuration. Do not introduce layers or dependencies without a concrete need.

## 4. Test organization and behavior

- Follow the active `playwright.config` discovery rules and use `.spec.ts` when that is the project's convention.
- Keep each scenario focused on one behavior, with descriptive titles and independent setup.
- Prefer Playwright locators, web-first assertions, and `expect` from `@playwright/test`.
- Do not share mutable state or depend on test execution order.
- Keep Node-only API, unit, and contract checks isolated from browser projects when the repository has multiple Playwright projects. Align `testMatch` and browser exclusions with the configured layout.
- Use `try/finally` or fixtures to clean up resources a test creates.

## 5. Protected tests and Git safety

Treat tests already published on GitHub as protected. If publication status cannot be verified, assume an existing test is protected.

Before changing a protected test:

1. Identify the exact test and file and explain why a new test or another solution will not work.
2. Obtain explicit chat authorization and the user's reason.
3. Create an issue recording the test/path, reason, date, and authenticated GitHub author, after authorization and before editing.
4. If authorization, GitHub access, or issue creation is unavailable, leave the test unchanged and report the blocker.

Do not commit, push, merge, open a pull request, create issues, or change external GitHub settings unless explicitly authorized. Preserve unrelated worktree changes. Never use destructive Git commands to discard work.

## 6. TypeScript and contracts

- Type public APIs, fixtures, request bodies, response bodies, Page Object methods, and generated data.
- Do not use `any` or `unknown` as TypeScript types in project code. Model external data with explicit contracts and runtime validation; stop with a clear error if a safe contract cannot be established.
- Public reporting and assertion helpers that accept or return response payloads must preserve payload types with generics.
- Do not disable type checking or globally weaken lint rules to make a change pass.
- Follow the project's configured strict typecheck and lint commands; lint warnings are failures when the project requires zero warnings.

## 7. Test data, isolation, and environments

- Prefer isolated, ephemeral test data. Use a timestamp and UUID when appropriate; sanitize generated values before using them in URLs or request bodies.
- Do not use generated secrets or credentials as test data.
- Keep API targets in environment configuration. Require a clearly named base URL, validate that it is an absolute HTTP/HTTPS URL, and fail explicitly when missing or invalid.
- Never hard-code service URLs, credentials, or silent fallback targets.
- Treat tests that create, update, or delete remote data as mutating. Run them only against an explicitly approved non-production environment.
- Keep `.env` local and ignored; maintain a safe `.env.example` with placeholders only.
- Do not place production secrets or private service endpoints in public examples or workflows.

## 8. Synchronization and assertions

- Prefer Playwright auto-waiting locators and web-first assertions.
- Use fixed sleeps only when no synchronization signal exists, and document why.
- Use explicit timeout overrides only for known environment constraints.
- Assert observable user behavior or documented API contracts, not implementation details.
- API assertions should verify status, relevant response shape, and resulting resource state where applicable.

## 9. Reporting and diagnostics

- Report actual and expected results in a named test step when the project has a shared reporting helper.
- Expected snapshots must come from the documented contract or scenario, not be copied from the observed response.
- For dynamic values, document explicit constraints while preserving useful actual diagnostics.
- On a mismatch, include a readable field-level diagnosis and expected/actual values while preserving the original assertion failure.
- Redact secrets and sensitive data in logs, attachments, traces, and diagnostics according to an explicit project policy. The portable default is to mask credentials, tokens, authorization data, and personal/sensitive fields. Do not expose secrets merely to preserve a complete payload.
- Keep UI reports focused on observable UI expectations; do not fabricate API snapshots for UI-only scenarios.

## 10. CI and pull requests

- CI should use a locked dependency install and run the project's typecheck, lint, and relevant Playwright projects.
- Use least-privilege workflow permissions and avoid exposing secrets to untrusted pull-request code.
- Select environments explicitly; pull requests must not silently target production.
- Preserve test reports as CI artifacts where useful, with an appropriate retention period.
- Do not commit generated reports, test results, browser auth state, or caches unless the project has a documented reason.
- Pull-request templates should accurately describe changed files, behavior/contracts, validation, risks, and related issues without implying checks passed when they were not run.

## 11. Validation and completion

Run the narrowest relevant check first, then broaden as justified. Use commands documented by the target repository. A change is complete only when:

- It follows the confirmed scope and the project's architecture.
- Existing protected tests remain unchanged unless the authorization process was completed.
- Relevant lint, typecheck, and tests pass.
- CI reflects the validation expected by the project.
- Generated artifacts and secrets are not included in the change.

When a check cannot run, report the exact command and blocker. Never claim an unrun check passed.

## 12. Template maintenance

- Keep this doctrine authoritative and portable.
- Put service-specific URLs/secrets, commands, test paths, report policy, and environment choices in a project profile, not in the universal rules.
- Update assistant adapters when this doctrine changes; adapters must remain short and non-conflicting.
- Do not apply this template to another repository without that repository owner's explicit authorization.
