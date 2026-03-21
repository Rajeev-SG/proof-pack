# CLAUDE.md

Use this repo through the issue-driven workflow.

## Defaults

- Prefer `pnpm`, `gh`, Linear MCP, and `playwright-cli`
- Reuse one branch and one PR per implementation issue
- Use the repo PR template and detailed commit messages

## Repo Commands

- `pnpm dev`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`

## Active Workflow

1. `RAJ-33` / GitHub `#2`: foundation and URL intake, merged
2. `RAJ-34` / GitHub `#3`: review-pack generation
3. `RAJ-35` / GitHub `#4`: polish, deploy, and proof

## Proof Bar

User-facing changes require both design proof and acceptance proof on desktop and mobile before the work is complete.

## Design Rejection Rules

- Fail the pass if desktop layout wastes width or creates long narrow panels.
- Fail the pass if the page falls into stacked-card composition with accidental whitespace.
- Fail the pass if the primary workflow is visually weaker than secondary explanatory content.
- Do not treat "responsive" as evidence of good design. Use fresh screenshots and judge composition directly.
- In critique and audit, explicitly check desktop proportion, panel width, whitespace intent, and AI-slop tells before moving to proof.
