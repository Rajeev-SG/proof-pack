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

## Repo Commands

- `pnpm dev`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`

## Workflow Contract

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

## Design Rejection Rules

- Fail the design pass if desktop uses long narrow reading columns when there is enough width for a broader composition.
- Fail the design pass if the page reads like stacked cards inside more cards instead of an intentional layout.
- Fail the design pass if large areas of whitespace feel accidental rather than balancing adjacent content.
- Fail the design pass if the primary action or result area is visually weaker than secondary explanatory content.
- Do not accept "responsive" as evidence of quality. Desktop composition, proportion, and visual rhythm must be judged directly from fresh screenshots.
- In `critique` and `audit`, explicitly answer:
  - does the desktop layout use width well?
  - are any panels unnaturally tall and narrow?
  - is whitespace intentional or just leftover?
  - does this still look obviously AI-generated?
- If any answer is weak, run `distill` before `polish` and do not proceed to proof until the structural layout is fixed.

## Current Next Step

Complete `RAJ-34` / GitHub issue `#3`, then move into `RAJ-35` for deployment and final proof.
