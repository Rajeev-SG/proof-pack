# Plan: Proof Pack MVP

> Source PRD: GitHub issue [#1](https://github.com/Rajeev-SG/proof-pack/issues/1), Linear issue `RAJ-32`
>
> Planning note: this breakdown was approved by assumption because this dry run explicitly asked for forward progress without blocking on live review rounds.

## Architectural decisions

Durable decisions that apply across all phases:

- **Routes**: one public landing and app route at `/`, plus a server endpoint for review generation
- **Schema**: no database in the MVP; review state is request-scoped
- **Key models**: `ReviewRequest`, `PageSnapshot`, `ReviewPack`, `ChecklistItem`, `ImprovementSuggestion`, `ShipReadinessScore`
- **Analysis boundary**: fetch public HTML, normalize content, extract structured signals, then generate a deterministic review pack with optional non-critical AI enrichment
- **Deployment**: deploy a low-cost web app to Vercel
- **Proof bar**: browser proof is required on desktop and mobile before shipped status

---

## Phase 1: Repo-Specific MVP Foundation

**User stories**: 11, 12, 13

### What to build

Turn the generic harness into a real product repo with the chosen app stack, verified local commands, a working URL submission flow, and clear user-facing handling for invalid, blocked, or unreachable pages.

### Acceptance criteria

- [ ] The repo runs locally with verified install, dev, lint, typecheck, test, and build commands
- [ ] A user can submit a public URL from the main page
- [ ] Invalid or unreachable URLs return clear, user-facing error states
- [ ] Repo guidance is updated with real product commands and execution workflow details

---

## Phase 2: Review Pack Vertical Slice

**User stories**: 1, 2, 3, 4, 5, 6, 8, 9, 14, 15

### What to build

Deliver the full review-pack experience end to end: fetch page content, extract useful page signals, generate the summary, critique, checklist, improvement suggestions, and ship-readiness score, then render the results on-page in a scan-friendly structure.

### Acceptance criteria

- [ ] A valid public URL produces a complete review pack on-page
- [ ] Output includes summary, hierarchy critique, accessibility and mobile checklist, three concrete suggestions, and score with explanation
- [ ] Review output distinguishes page observations from inferred recommendations where appropriate
- [ ] The deterministic path remains useful even without optional AI assistance

---

## Phase 3: Design, Deploy, And Proof

**User stories**: 7, 10, 13

### What to build

Refine the public interface into a distinctive, coherent product surface, deploy it to a live URL, and run the full layered design gate plus browser-backed acceptance proof with saved artifacts and aligned ticket state.

### Acceptance criteria

- [ ] The UI has a clear art direction and a coherent task sequence on desktop and mobile
- [ ] The deployed app is reachable at a live public URL
- [ ] `design-proof` artifacts exist for desktop and mobile with console checks
- [ ] `acceptance-proof` artifacts exist for the core URL-in to review-pack-out journey

