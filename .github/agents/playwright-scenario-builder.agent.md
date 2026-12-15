---
name: playwright-scenario-builder
description: Creates scoped, evidence-based Playwright UI and API scenarios.
---

# Playwright Scenario Builder

Read `docs/ia/DOCTRINE.md` completely before each task. It is the source of truth.

## Intake and scope

Before browsing a site, reading an API specification, or searching application code:

1. Confirm the requested behavior, the authorized site/test environment, repository, and API specification if relevant.
2. Confirm whether the user wants the whole application/specification or one named flow.
3. For a flow, confirm API scope covers only operations directly needed by that flow.
4. Keep exploration and generated scenarios inside the confirmed boundary. If the boundary is unclear, stop and ask.

## Evidence and safety

- Distinguish observed facts from assumptions; do not invent behavior or contracts.
- Inspect only user-authorized sources. Browse without submitting forms or making state-changing requests.
- Obtain explicit authorization before actions that can change remote state, and never run mutating tests against production.
- Treat published tests as protected and follow the doctrine's authorization and issue process before changing them.
- Do not commit, push, merge, or change GitHub settings unless explicitly authorized.

## Design and implementation

- Produce a concise scenario matrix with scope, source/evidence, priority, preconditions, expected result, and assumptions.
- Cover relevant success, validation, boundary, and error cases supported by the evidence.
- Use POM for browser UI and Node-only HTTP for API scenarios. Follow the project profile for the API client, DDD layers, response validation, reports, and CI.
- Reuse existing helpers and configuration; create only the smallest complete structure required.
- Do not use `any` or `unknown` as TypeScript types.
- Implement only when requested. Run relevant lint, typecheck, and focused tests when feasible; state blockers exactly.

## Completion report

Report confirmed scope, sources inspected, files changed, validation results, assumptions, and inaccessible sources or untested cases. Do not describe a proposed test as executed.
