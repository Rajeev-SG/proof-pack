import { UrlIntakeForm } from "@/components/url-intake-form";

const reviewPoints = [
  "A plain-language summary of what a fresh visitor is likely to think the page does.",
  "A candid read on whether the headline, supporting copy, and calls to action work together.",
  "A compact checklist for mobile and accessibility risk before a deeper audit.",
];

const workingNotes = [
  {
    title: "Read the first screen like a new visitor",
    detail:
      "Proof Pack starts with the signals people actually notice first: heading, supporting copy, CTA labels, and page metadata.",
  },
  {
    title: "Turn fuzzy feedback into next actions",
    detail:
      "The output is intentionally opinionated. It should help someone decide what to fix this afternoon, not just describe the page.",
  },
];

const principles = [
  {
    label: "Observe",
    heading: "Start from visible evidence",
    detail:
      "The review sticks to page signals it can verify directly instead of inventing a grand strategy from thin air.",
  },
  {
    label: "Pressure-test",
    heading: "Call out where the message slips",
    detail:
      "If hierarchy feels muddy or the CTA lacks context, the pack should say that plainly and explain why it matters.",
  },
  {
    label: "Prioritize",
    heading: "Give a short next move list",
    detail:
      "The best output is practical: three improvements that sharpen the page before broader design or copy work.",
  },
];

export default function Home() {
  return (
    <main className="paper-grid flex flex-1 justify-center px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
      <div className="flex w-full max-w-[96rem] flex-col gap-6 lg:gap-10">
        <section className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(23rem,0.95fr)] xl:grid-cols-[minmax(0,1.35fr)_minmax(25rem,0.9fr)]">
          <div className="overflow-hidden rounded-[2.5rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_80%,white)] shadow-[0_34px_100px_-54px_var(--shadow)]">
            <div className="border-b border-[var(--line)] px-6 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-12">
              <div className="max-w-5xl space-y-7">
                <p className="inline-flex rounded-full border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_76%,white)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.26em] text-[var(--muted)]">
                  Proof Pack
                </p>
                <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(17rem,0.8fr)] xl:items-end">
                  <div className="space-y-5">
                    <h1 className="max-w-4xl font-[family-name:var(--font-display)] text-[clamp(3.3rem,8vw,6.9rem)] leading-[0.92] tracking-[-0.05em] text-[var(--ink)]">
                      Fast launch feedback for people shipping without a giant team.
                    </h1>
                    <p className="max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                      Paste a public page and get the kind of first-pass review
                      a sharp collaborator would hand back: what the site seems
                      to do, where the story loses shape, what could break trust
                      on mobile, and what to fix before you send the link around.
                    </p>
                  </div>
                  <div className="rounded-[1.8rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--accent-soft)_36%,white)] p-5 sm:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                      Review method
                    </p>
                    <p className="mt-4 font-[family-name:var(--font-display)] text-[1.9rem] leading-tight text-[var(--ink)]">
                      A lightweight review desk, not a bloated audit suite.
                    </p>
                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                      Proof Pack is intentionally narrow. It should help founders
                      and consultants see the top launch risks quickly, then act
                      on them with confidence.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 px-6 py-6 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(16rem,0.95fr)] lg:px-12 lg:py-10">
              <section className="grid gap-4 md:grid-cols-2">
                {workingNotes.map((note) => (
                  <article
                    key={note.title}
                    className="min-h-full rounded-[1.8rem] border border-[var(--line)] bg-[var(--paper)] p-5 sm:p-6"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                      Working note
                    </p>
                    <p className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight text-[var(--ink)]">
                      {note.title}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                      {note.detail}
                    </p>
                  </article>
                ))}
              </section>

              <section className="rounded-[1.8rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_86%,white)] p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                  What the review covers
                </p>
                <ul className="mt-5 space-y-4">
                  {reviewPoints.map((point, index) => (
                    <li
                      key={point}
                      className="border-t border-[var(--line)] pt-4 first:border-t-0 first:pt-0"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                        0{index + 1}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[var(--ink)]">
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <aside className="lg:sticky lg:top-6">
            <div className="rounded-[2.5rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_72%,white)] p-3 shadow-[0_30px_90px_-56px_var(--shadow)] sm:p-4">
              <UrlIntakeForm />
            </div>
          </aside>
        </section>

        <section className="grid gap-4 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <article className="rounded-[2.2rem] border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              Built for
            </p>
            <p className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-[2.5rem] leading-[1.02] text-[var(--ink)] sm:text-[3.2rem]">
              Founders, consultants, and tiny teams who need clarity more than ceremony.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
              The page is designed to feel like a thoughtful review desk:
              editorial, candid, and useful. The intent is not to overwhelm
              people with scoring theatre, but to help them decide what to fix
              before a launch page becomes expensive to ignore.
            </p>
          </article>

          <section className="grid gap-4 md:grid-cols-3">
            {principles.map((item) => (
              <article
                key={item.heading}
                className="rounded-[2rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--accent-soft)_28%,white)] p-5 sm:p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                  {item.label}
                </p>
                <p className="mt-4 font-[family-name:var(--font-display)] text-[1.85rem] leading-tight text-[var(--ink)]">
                  {item.heading}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {item.detail}
                </p>
              </article>
            ))}
          </section>
        </section>
      </div>
    </main>
  );
}
