# Proof Pack

Proof Pack is a new product repo for a lightweight launch-review tool that turns a public webpage URL into a concise review pack for indie makers and consultants.

## Lifecycle Stage

This repository is in the generic harness and planning stage. The repo is scaffolded for issue-driven delivery, but the product shape, implementation plan, and execution backlog are intentionally being finalized through the workflow chain.

## Source Of Truth

- `README.md`: current repo purpose, lifecycle stage, and next step
- `AGENTS.md`: repo-local agent workflow and validation guidance
- `CLAUDE.md`: Claude-facing mirror of repo workflow guidance
- `plans/`: local implementation plans produced by `prd-to-plan`
- `docs/ops/secrets.md`: app secret contract and Infisical guidance
- `docs/ops/vendor-auth.md`: vendor auth checks for GitHub, Vercel, Cloudflare, and Google Cloud
- `.github/pull_request_template.md`: reusable one-branch, one-PR delivery template

## Exact Next Step

Run `write-a-prd`, then `prd-to-plan`, then `prd-to-issues`. Only run `docs-sweep` if the PRD exposes real external unknowns that need a stored research pack before planning.

## Current Assumptions

- Repo root: `/Users/rajeev/Code/proof-pack`
- GitHub issues and Linear issues will be kept aligned through one shared Linear project for this product
- Deploy target will favor the cheapest sensible hosted path supported by the environment, likely Vercel unless the PRD reveals a better fit
- User-facing changes must pass the layered design gate and real browser proof on desktop and mobile before being called complete

## Expected Workflow

1. Bootstrap the repo harness
2. Create a PRD issue and paired Linear planning issue
3. Convert the PRD into a local plan
4. Convert the PRD into implementation issues aligned to the shared Linear project
5. Tighten the README and repo guidance with real commands and deploy details
6. Implement the MVP through one issue branch and one reusable PR
7. Deploy to a live URL
8. Run `design-proof` and `acceptance-proof`

