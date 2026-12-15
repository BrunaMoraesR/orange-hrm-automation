# Playwright Automation Governance

A reusable starting point for Playwright automation repositories. The authoritative, vendor-independent rules live in [`docs/ia/DOCTRINE.md`](docs/ia/DOCTRINE.md); assistant-specific files point back to that source instead of maintaining competing policies.

## What this template provides

- Typed Playwright guidance for browser and Node-only API tests.
- Page Object Model, fixtures, test isolation, synchronization, validation, and CI conventions.
- API architecture and runtime contract-validation guidance for TypeScript projects.
- Repository safety and protected-test procedures.
- Instruction adapters for GitHub Copilot, Claude, Gemini, and agents that read `AGENTS.md`.
- A project-profile template and optional CI / pull request examples.

## Adopt this template

1. Use GitHub's **Use this template** action to create a new repository, or copy only the needed files into an existing project.
2. Before applying these rules to any repository, obtain explicit authorization from its owner.
3. Read `docs/ia/DOCTRINE.md` and complete `docs/ia/PROJECT_PROFILE_TEMPLATE.md` for the target project.
4. Replace example commands, environment-variable names, test paths, API tooling, and project-specific policies with verified values. Do not copy example URLs or secrets into source.
5. Confirm which assistant products are in use and configure their project-level instruction mechanism. Keep the doctrine canonical; do not let adapters contradict it.
6. Review the CI example and pull-request template. Enable only checks and secrets that the project actually uses.

This repository is a starting point, not a requirement to add every folder, dependency, workflow, or API layer to every project. Create only what the implementation needs.

## Project-specific rules

The source project includes ServeRest-specific environment names, API reporting helpers, and workflow behavior. Those details are intentionally not universal defaults. The profile template records where a project-specific decision is needed. In particular, choose a report-redaction policy that protects credentials, tokens, authorization headers, and personal data; do not treat the source project's report policy as a safe default.

## Gemini instructions

`GEMINI.md` is the shared project-instruction adapter for Gemini CLI and Gemini Code Assist. Configure the relevant product to load the repository's project context if it does not do so automatically. Keep product-specific setup in the official settings for that product and keep project rules in the canonical doctrine.
