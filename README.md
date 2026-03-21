# Proof Pack

Proof Pack is a lightweight launch-review tool for indie makers and consultants. A user pastes a public webpage URL and gets a concise review pack covering what the page appears to do, where the hierarchy loses clarity, likely accessibility or mobile risks, concrete improvement suggestions, and a ship-readiness score.

## Lifecycle Stage

This repository is in shipped MVP maintenance. Planning artifacts remain in the repo as the system of record, the product is deployed live, and current work is focused on keeping design proof, README evidence, and workflow state aligned.

## Current Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Vitest for targeted unit coverage
- Vercel for the cheapest sensible deploy path

## Verified Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Source Of Truth

- `docs/prd/proof-pack-mvp.md`: product requirements and scope boundaries
- `plans/proof-pack-mvp.md`: tracer-bullet implementation plan
- `docs/issues/`: repo-local copies of the execution issue bodies
- `README.md`: current product and workflow overview
- `AGENTS.md`: repo-local agent workflow and validation guidance
- `CLAUDE.md`: Claude-facing mirror of repo workflow guidance
- `docs/ops/secrets.md`: app secret contract and Infisical guidance
- `docs/ops/vendor-auth.md`: vendor auth checks for GitHub, Vercel, Cloudflare, and Google Cloud
- `.github/pull_request_template.md`: reusable one-branch, one-PR delivery template

## Exact Next Step

Review the latest live layout and decide whether the next slice should target stronger visual polish, broader review heuristics, or tighter proof automation.

## Workflow State

- GitHub repo: `https://github.com/Rajeev-SG/proof-pack`
- Shared Linear project: `Proof Pack`
- PRD issue: GitHub `#1`, Linear `RAJ-32`
- Execution issues:
  - GitHub `#2`, Linear `RAJ-33`: foundation and URL intake, completed through PR `#5`
  - GitHub `#3`, Linear `RAJ-34`: review-pack generation, completed through PR `#6`
  - GitHub `#4`, Linear `RAJ-35`: polish, deploy, and proof, completed through PR `#7`
- Docs-sweep was intentionally skipped because the blank repo and chosen stack did not present enough external unknowns to justify a stored research pack before planning

## Current Screenshots

Idle state at wide desktop:

![Proof Pack wide desktop idle](output/playwright/layout-wide-1575.png)

Generated review pack at wide desktop:

![Proof Pack wide desktop result](output/playwright/layout-wide-result-1575.png)

Generated review pack at mobile width:

![Proof Pack mobile result](output/playwright/layout-result-mobile-390.png)

## Deployment Guidance

Use Vercel CLI from the repo root:

```bash
vercel
vercel deploy --prod
```

Current live URL: `https://proof-pack.vercel.app`

Current proof artifacts:

- `output/acceptance/design-proof.md`
- `output/acceptance/acceptance-proof.md`
- `output/playwright/`

## Delivery Contract

1. One issue, one branch, one PR by default
2. Detailed commit messages with `Why`, `What`, and `Validation`
3. Keep GitHub and Linear cross-linked
4. Run the layered design gate for user-facing work
5. Do not move Linear issues to `Done` until merge, deploy, and proof are all complete

## Design Gate Notes

For this repo, a design pass fails by default if desktop layout wastes width, creates tall narrow panels, or falls back to stacked-card composition with accidental whitespace. Fresh desktop and mobile screenshots must show intentional proportion, clear task sequence, and a visually dominant review workflow before the pass can be considered complete.
