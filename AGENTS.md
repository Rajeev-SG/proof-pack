# AGENTS.md

## Repo Intent

This repo is for Proof Pack, a user-facing product that should be delivered through the shared issue-driven workflow rather than ad hoc coding.

## Tooling

- Prefer installed tools already available on this machine.
- Prefer `pnpm` over `npm`.
- Prefer `uv` over `pip` or `venv`.
- Prefer `gh` for GitHub issues and PRs.
- Prefer Linear MCP for Linear project and issue alignment.
- Prefer `playwright-cli` for automated browser validation and proof.

## Workflow Contract

- Keep the first harness generic until `write-a-prd -> prd-to-plan -> prd-to-issues` has established the real product shape.
- Use exactly one shared Linear project for Proof Pack before creating any Linear issues.
- Do not create unprojected Linear issues.
- Default to one issue, one branch, and one PR.
- Reuse the same PR for the active implementation issue until merge.
- Use detailed multi-line commit messages with `Why`, `What`, and `Validation`.

## Search And Escalation

- Start with `rg --files`, `rg -n`, `fd`, and direct file reads.
- Escalate to `probe`, `qmd`, `context7`, or browser tooling when the first source is weak.
- If local shell inspection has not materially narrowed the problem after roughly `8-10` commands, stop and switch tools or improve observability.

## Validation

- Validate touched code with the narrowest relevant checks first.
- For user-facing work, do not stop at build or unit tests.
- Run the layered design gate:
  - establish design context
  - `frontend-design`
  - `critique`
  - `audit`
  - structural fixes if needed
  - `polish`
  - `design-proof`
  - `acceptance-proof`
- Proof must cover desktop and mobile, include console checks, and verify task sequencing as well as layout quality.

## Current Next Step

Use `write-a-prd` for Proof Pack, then `prd-to-plan`, then `prd-to-issues`, then return for a second-pass README and guidance update.

