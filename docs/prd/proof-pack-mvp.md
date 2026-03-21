# Proof Pack MVP PRD

## Problem Statement

Indie makers, solo founders, and consultants often need fast, practical feedback on a public landing page before a launch, a client handoff, or a design/copy revision. Existing options tend to be too heavy, too expensive, too generic, or too specialized. They want a lightweight tool that helps them understand what a page appears to do, where the page hierarchy is unclear, where obvious accessibility or mobile risks may exist, and what they should improve next.

## Solution

Proof Pack lets a user paste a public webpage URL and receive a concise launch-review pack in one pass. The pack includes:

- a summary of what the page appears to do
- a critique of landing-page hierarchy and clarity
- a focused accessibility and mobile-risk checklist
- three concrete copy or design improvement suggestions
- a ship-readiness score with a short rubric-based explanation

The experience should feel immediate, calm, and opinionated. It should help a user move from uncertainty to a short list of sensible next actions without requiring a full audit workflow.

## User Stories

1. As an indie maker, I want to paste my homepage URL and get a quick summary of what my site appears to do, so that I can tell whether my positioning is legible to a fresh visitor.
2. As a consultant, I want a fast review pack for a client landing page, so that I can give useful first-pass feedback without running a heavy manual audit.
3. As a founder preparing to launch, I want a critique of message hierarchy and clarity, so that I can catch confusing page structure before I share the site widely.
4. As a product builder, I want a lightweight accessibility and mobile-risk checklist, so that I can spot obvious issues without needing a full accessibility engagement.
5. As a solo operator, I want three concrete improvement suggestions, so that I know what to change first instead of receiving vague advice.
6. As a marketer, I want the suggestions to be specific to the analyzed page, so that the output feels actionable rather than generic.
7. As a user reviewing multiple iterations, I want the output sections to be clearly labeled and easy to scan, so that I can compare revisions mentally even without saved history.
8. As a time-constrained founder, I want a ship-readiness score with an explanation, so that I can decide whether the page is ready to share or needs another pass.
9. As a skeptical user, I want the tool to distinguish observed page facts from inferred conclusions, so that I can trust the output more.
10. As a mobile visitor advocate, I want the checklist to call out likely narrow-screen risks, so that the review helps beyond desktop-first thinking.
11. As a user pasting a bad or blocked URL, I want clear failure messaging, so that I understand whether the issue is formatting, network reachability, or site restrictions.
12. As a budget-conscious builder, I want the product to run on a cheap hosting path, so that the tool remains sustainable to operate.
13. As a user trying the tool for the first time, I want the page flow to be obvious on desktop and mobile, so that input, action, and output appear in a coherent order.
14. As a reviewer, I want the generated pack displayed directly on-page, so that I can use it immediately without downloads or account creation.
15. As a user of a public marketing page with limited metadata, I want the tool to still provide a useful fallback analysis, so that the product does not depend entirely on ideal HTML structure.

## Implementation Decisions

- Build a single user-facing MVP centered on one input flow: URL in, review pack out.
- Limit MVP scope to public landing or marketing pages and other fetchable public URLs. Authenticated pages are out of scope.
- Prefer a cheap, free-tier-friendly web stack and hosting path suitable for quick deployment and low operating cost.
- Use a deterministic analysis pipeline that can produce useful output from page structure and content extraction, with optional model assistance only if it remains non-critical.
- Separate observations from inferences in the result copy so the user can tell what came directly from the page versus what is interpretive.
- Expose a small, explainable ship-readiness rubric instead of an opaque score.
- Design the UI so the task sequence is clear: input or setup, action, result summary, deeper critique, then improvement steps.
- Favor a distinctive but calm product surface rather than a generic AI dashboard layout.
- Major modules should include:
  - page fetch and normalization
  - content extraction and structured page signals
  - review-pack generation
  - score and rubric generation
  - result rendering and error handling

## Testing Decisions

- Good tests should verify external behavior and useful outcomes rather than internal implementation details.
- Test the fetch and normalization layer against reachable pages and expected failure modes.
- Test the analysis pipeline for stable section generation, rubric scoring boundaries, and graceful fallback behavior.
- Test the user-facing route or form for valid URL submission, visible result rendering, and user-friendly errors.
- Run browser-based proof for the real user journey because this product is user-facing and sequence-sensitive.
- Validate the shipped UI on desktop and mobile, including both layout quality and the order of input, action, and output.
- Use targeted integration coverage for the main end-to-end flow, then rely on `design-proof` and `acceptance-proof` for final shipped evidence.

## Out Of Scope

- Authentication or user accounts
- Saved history, reports library, or team collaboration
- PDF export or shareable report generation
- Full accessibility audits, SEO audits, or performance benchmarking suites
- Support for private, authenticated, or paywalled pages
- Multi-page crawling, competitive analysis, or sitewide analysis
- Agency-grade annotation workflows or screenshot commenting

## Further Notes

- The main product risk is reliability across sites with unusual markup, anti-bot protection, or JavaScript-heavy rendering.
- The score must be explainable enough that users do not dismiss it as arbitrary.
- If AI assistance is used, the MVP still needs a workable non-paid fallback path so the core value is not locked behind a paid dependency.
- This PRD uses reasonable assumptions synthesized from the initial product prompt because the workflow exercise explicitly requested forward progress without blocking on live interview back-and-forth.

Linear: RAJ-32
