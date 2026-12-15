# Playwright Project Profile

Complete and review this file when adopting the governance template. Replace every bracketed value. Do not commit secrets, local `.env` files, or private URLs.

## Project boundary

- Application/API under test: `[name and approved scope]`
- Scenario scope: `[whole application/specification or named flow]`
- Authoritative business/API contract sources: `[paths or links]`
- Explicitly out-of-scope areas: `[list or none]`

## Runtime and commands

- Language/runtime: `[for example, TypeScript and Node LTS]`
- Playwright config: `[path]`
- Test discovery and projects: `[directories, testMatch, browser/Node separation]`
- Install command: `[locked install command]`
- Typecheck command: `[command or not applicable]`
- Lint command and warning policy: `[command and policy]`
- Focused test commands: `[commands]`
- Full test command: `[command]`

## Browser and API architecture

- Browser workflows use POM: `[yes/no and project conventions]`
- Shared fixtures and teardown: `[path or approach]`
- API HTTP client and Node-only rules: `[client and constraints]`
- API domain/application/infrastructure layers: `[required layers or why unnecessary]`
- OpenAPI source and runtime validator strategy: `[source and paths]`
- Node-only Playwright projects and browser exclusions: `[configuration]`

## Environments and secrets

- Required local environment variable names: `[names only, no values]`
- Safe example file: `[path]`
- Approved non-production test environments: `[names, no URLs]`
- Which tests mutate remote state: `[tests/suites]`
- CI secret names and branch/environment mapping: `[names and rules]`
- Production test restrictions and approval process: `[policy]`

## Data, cleanup, and reports

- Test data isolation/uniqueness: `[approach]`
- Cleanup guarantees: `[fixtures, finally, or other]`
- Required API request reporting helper: `[path or none]`
- Expected/actual payload reporting format: `[format]`
- Explicit redaction policy for logs, traces, and attachments: `[fields/classes to mask]`
- Sensitive values that must never appear in reports: `[list]`

## CI and repository policy

- Required workflow checks: `[commands/projects]`
- Artifact paths and retention: `[paths/retention]`
- Generated paths excluded from Git: `[paths]`
- Protected-test process and issue requirements: `[path or repository policy]`
- Pull-request template: `[path or none]`

## Project-specific exceptions

Document each exception with its scope, reason, owner, and review trigger. Do not weaken security, repository integrity, or protected-test requirements without explicit authorization.

| Rule | Scope | Reason | Owner/review trigger |
| --- | --- | --- | --- |
| `[exception or none]` | `[files/projects]` | `[reason]` | `[owner/condition]` |

## Source-project migration notes

The source project uses TypeScript, Playwright, Node, Axios for API calls, POM for browser UI, and DDD layers for API clients. It validates response contracts by OpenAPI operation and status at runtime, keeps API specs out of browser projects, and runs ESLint with zero warnings. These are source-project conventions; choose and document applicable equivalents for the target project.

Its Node-only Playwright projects are grouped under `tests/api/`, `tests/unit/`, and `tests/contract/`, with project `testMatch` aligned to those directories and browser projects excluding them; it does not use tags to separate these groups. Dynamic data uses a timestamp plus `crypto.randomUUID()` where appropriate and is sanitized before use. `check-webkit.cjs` is a standalone WebKit smoke check, not part of the Playwright Test suite.

The source project's ServeRest configuration requires `SERVEREST_BASE_URL`, configured from a local ignored `.env` or CI secret. Its CI uses `SERVEREST_BASE_URL_DEV` for pull requests targeting `develop`; `SERVEREST_BASE_URL_HMG` and `SERVEREST_BASE_URL_PRD` are reserved for separately scoped workflows. Its manual workflow allows DEV/HMG selection only. Its current API suite mutates remote data and must never run against PRD. These names and environment mappings are examples only; do not copy them unless they are valid for the target project.

The source project's API reporting behavior is also project-specific: every API request in an API spec runs through `runApiRequestStep` in `utils/testing/api-response-report.ts`, creating a named Playwright Test Step and JSON attachment with expected and actual status/body for both passes and failures. Expected snapshots come from documented contracts or scenario expectations, not copied responses. Divergences include a readable field-level comparison while preserving the original assertion failure. Adapt these requirements and paths to the target project; do not imply that this helper exists unless it has been implemented there.

Its current report policy redacts only password fields and preserves other values, including token/authorization fields. Review that policy rather than copying it. The portable doctrine recommends masking credentials, tokens, authorization data, and sensitive fields.
