## Parent PRD

#1

## What to build

Deliver the end-to-end review-pack vertical slice. For a valid public URL, fetch and normalize the page, extract structured signals, generate the summary, hierarchy critique, accessibility and mobile-risk checklist, three concrete suggestions, and a ship-readiness score, then render the result on-page in a scan-friendly format.

## Acceptance criteria

- [ ] A valid public URL produces a complete review pack on-page
- [ ] Output includes summary, hierarchy critique, checklist, three suggestions, and score with explanation
- [ ] Output clearly separates page observations from inferred recommendations where appropriate
- [ ] The deterministic path still produces a useful result without requiring optional AI enrichment

## Blocked by

- Blocked by #2

## User stories addressed

- User story 1
- User story 2
- User story 3
- User story 4
- User story 5
- User story 6
- User story 8
- User story 9
- User story 14
- User story 15

## Delivery contract

- Branch: reuse one ticket branch derived from the final ticket identifier
- PR: reuse one PR for that branch until merge
- Commit messages: use the ticket-prefixed `Why` / `What` / `Validation` format
- Close-out: GitHub closes from the merged PR; Linear moves to `Done` only after merge and any required deploy or proof

