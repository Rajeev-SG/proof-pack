## Parent PRD

#1

## What to build

Turn the generic repo into a running product app with verified local commands, the chosen deploy-friendly stack, and the first public interaction surface for Proof Pack. A user should be able to land on the page, understand the product, submit a public URL, and receive clear feedback when the URL is invalid, blocked, or unreachable.

## Acceptance criteria

- [ ] The repo has a working app scaffold with verified install, dev, lint, typecheck, test, and build commands
- [ ] The main page supports public URL submission
- [ ] Invalid or unreachable URLs show clear user-facing error states
- [ ] The README and repo guidance are updated with real product commands and issue-driven workflow usage

## Blocked by

None - can start immediately

## User stories addressed

- User story 11
- User story 12
- User story 13

## Delivery contract

- Branch: reuse one ticket branch derived from the final ticket identifier
- PR: reuse one PR for that branch until merge
- Commit messages: use the ticket-prefixed `Why` / `What` / `Validation` format
- Close-out: GitHub closes from the merged PR; Linear moves to `Done` only after merge and any required deploy or proof

