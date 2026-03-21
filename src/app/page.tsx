import { UrlIntakeForm } from "@/components/url-intake-form";

const reviewPoints = [
  "What the page appears to promise within a few seconds",
  "Where hierarchy or clarity starts to wobble",
  "Obvious accessibility and mobile-risk flags worth fixing first",
];

export default function Home() {
  return (
    <main className="paper-grid flex flex-1 justify-center px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex w-full max-w-7xl flex-col gap-6 lg:grid lg:grid-cols-[1.3fr_0.7fr]">
        <section className="overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_78%,white)] shadow-[0_30px_80px_-42px_var(--shadow)]">
          <div className="grid gap-8 border-b border-[var(--line)] px-6 py-6 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:px-10 lg:py-9">
            <div className="space-y-6">
              <p className="inline-flex rounded-full border border-[var(--line)] bg-[var(--paper)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                Proof Pack
              </p>
              <div className="space-y-4">
                <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-5xl leading-[0.94] tracking-[-0.04em] text-[var(--ink)] sm:text-6xl lg:text-7xl">
                  Fast launch feedback for people shipping without a giant team.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                  Paste a public page and get the first pass a sharp reviewer
                  would hand back: what the site seems to do, where the message
                  loses focus, the obvious mobile and accessibility risks, and
                  what to improve before you ship.
                </p>
              </div>
              <UrlIntakeForm />
            </div>

            <aside className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--paper)] p-5 sm:p-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                  Review method
                </p>
                <p className="font-[family-name:var(--font-display)] text-2xl leading-tight text-[var(--ink)]">
                  Lightweight by design, useful by structure.
                </p>
                <p className="text-sm leading-7 text-[var(--muted)]">
                  Proof Pack reads visible page signals first, then turns them
                  into a short launch memo you can act on quickly.
                </p>
                <ul className="grid gap-3 border-t border-[var(--line)] pt-4 text-sm leading-7 text-[var(--muted)]">
                  <li>- reads headlines, CTA labels, structure, and metadata</li>
                  <li>- flags obvious accessibility and mobile risks before a deep audit</li>
                  <li>- scores only what the page lets it verify directly</li>
                </ul>
              </div>
            </aside>
          </div>

          <div className="grid gap-6 px-6 py-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-8">
            <section className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--paper)] p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                What the review will cover
              </p>
              <ul className="mt-5 space-y-4">
                {reviewPoints.map((point) => (
                  <li
                    key={point}
                    className="border-t border-[var(--line)] pt-4 text-sm leading-7 text-[var(--ink)]"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            <section className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  heading: "Observe",
                  detail:
                    "Start from the actual page: title, headings, calls to action, and structural signals.",
                },
                {
                  heading: "Pressure-test",
                  detail:
                    "Call out where the hierarchy breaks down and where mobile or accessibility risk is obvious.",
                },
                {
                  heading: "Prioritize",
                  detail:
                    "Turn the review into a short list of specific, realistic next moves instead of generic advice.",
                },
              ].map((item) => (
                <article
                  key={item.heading}
                  className="rounded-[1.5rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_84%,white)] p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                    {item.heading}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[var(--ink)]">
                    {item.detail}
                  </p>
                </article>
              ))}
            </section>
          </div>
        </section>

        <section className="grid gap-6">
          <article className="rounded-[2rem] border border-[var(--line)] bg-[var(--paper)] p-6 shadow-[0_24px_60px_-38px_var(--shadow)]">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              Built for
            </p>
            <p className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight text-[var(--ink)]">
              founders, consultants, and tiny teams who need clarity more than
              ceremony.
            </p>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Proof Pack is intentionally narrow. It is not a full audit suite.
              It is a fast, opinionated review that helps people decide what to
              fix before launch.
            </p>
          </article>

          <article className="rounded-[2rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--accent-soft)_38%,white)] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              Use the pack like this
            </p>
            <ol className="mt-4 space-y-3 text-sm leading-7 text-[var(--ink)]">
              <li>1. Read the summary to see what a fresh visitor is likely to infer first.</li>
              <li>2. Fix the top two hierarchy or checklist risks before broader polish.</li>
              <li>3. Re-run the page after edits until the score and suggestions stabilize.</li>
            </ol>
          </article>
        </section>
      </div>
    </main>
  );
}
