import { UrlIntakeForm } from "@/components/url-intake-form";

const reviewPoints = [
  {
    number: "01",
    title: "What the page appears to do",
    detail:
      "A plain-language read on the promise a fresh visitor is most likely to take away in the first few seconds.",
  },
  {
    number: "02",
    title: "Where the hierarchy loses shape",
    detail:
      "A candid critique of how the headline, supporting copy, and calls to action do or do not work together.",
  },
  {
    number: "03",
    title: "What to fix before sharing it widely",
    detail:
      "A compact checklist and a short improvement list focused on mobile risk, accessibility, and message clarity.",
  },
];

const proofPackUses = [
  "Catch muddled messaging before launch day while the page is still cheap to change.",
  "Pressure-test a redesign and see whether the story got sharper or just busier.",
  "Give clients or teammates a concrete first-pass review instead of vague taste notes.",
];

const principles = [
  {
    label: "Observe",
    detail:
      "Start from the visible page signals people actually notice, not an imagined strategy deck.",
  },
  {
    label: "Pressure-test",
    detail:
      "Say plainly when the message slips, the CTA competes with itself, or the page feels too busy.",
  },
  {
    label: "Prioritize",
    detail:
      "Turn the output into a short next-move list someone can act on this afternoon.",
  },
];

export default function Home() {
  return (
    <main className="paper-grid flex flex-1 justify-center px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
      <div className="flex w-full max-w-[96rem] flex-col gap-6 lg:gap-8">
        <section className="overflow-hidden rounded-[2.7rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_84%,white)] shadow-[0_34px_100px_-56px_var(--shadow)]">
          <div className="grid gap-0 xl:grid-cols-[minmax(0,1.12fr)_minmax(24rem,0.88fr)]">
            <div className="border-b border-[var(--line)] xl:border-b-0 xl:border-r">
              <section className="px-6 py-7 sm:px-8 lg:px-12 lg:py-11">
                <div className="max-w-5xl space-y-6">
                  <p className="inline-flex rounded-full border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_74%,white)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                    Proof Pack
                  </p>
                  <h1 className="max-w-4xl font-[family-name:var(--font-display)] text-[clamp(3.5rem,7vw,6.6rem)] leading-[0.92] tracking-[-0.05em] text-[var(--ink)]">
                    Fast launch feedback for people shipping without a giant team.
                  </h1>
                  <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(17rem,0.8fr)] lg:items-end">
                    <p className="max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                      Paste a public page and get the kind of first-pass review
                      a sharp collaborator would hand back: what the site seems
                      to do, where the message loses shape, what could break
                      trust on mobile, and what to fix before you send the link
                      around.
                    </p>
                    <div className="rounded-[1.8rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--accent-soft)_34%,white)] p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                        Review method
                      </p>
                      <p className="mt-3 font-[family-name:var(--font-display)] text-[2rem] leading-tight text-[var(--ink)]">
                        A review desk, not a bloated audit suite.
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                        Narrow by design, candid in tone, and built to help
                        small teams decide what to fix next.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="border-t border-[var(--line)] px-6 py-6 sm:px-8 lg:px-12 lg:py-9">
                <div className="grid gap-6 xl:grid-cols-[minmax(0,1.08fr)_minmax(18rem,0.92fr)]">
                  <article className="rounded-[1.9rem] border border-[var(--line)] bg-[var(--paper)] p-5 sm:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                      In one pass you get
                    </p>
                    <div className="mt-5 grid gap-4">
                      {reviewPoints.map((point) => (
                        <section
                          key={point.number}
                          className="grid gap-3 border-t border-[var(--line)] pt-4 first:border-t-0 first:pt-0 md:grid-cols-[4.5rem_minmax(0,1fr)]"
                        >
                          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                            {point.number}
                          </p>
                          <div className="space-y-2">
                            <p className="font-[family-name:var(--font-display)] text-[2rem] leading-tight text-[var(--ink)]">
                              {point.title}
                            </p>
                            <p className="text-sm leading-7 text-[var(--muted)]">
                              {point.detail}
                            </p>
                          </div>
                        </section>
                      ))}
                    </div>
                  </article>

                  <div className="grid gap-4">
                    <aside className="rounded-[1.9rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_92%,white)] p-5 sm:p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                        Use it when
                      </p>
                      <ul className="mt-4 space-y-4">
                        {proofPackUses.map((item) => (
                          <li
                            key={item}
                            className="border-t border-[var(--line)] pt-4 text-sm leading-7 text-[var(--ink)] first:border-t-0 first:pt-0"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </aside>

                    <aside className="rounded-[1.9rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--accent-soft)_24%,white)] p-5 sm:p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                        Built for
                      </p>
                      <p className="mt-4 font-[family-name:var(--font-display)] text-[2.2rem] leading-[1.04] text-[var(--ink)]">
                        Founders, consultants, and tiny teams who need clarity more than ceremony.
                      </p>
                      <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                        The page should feel like a thoughtful review desk:
                        editorial, candid, and useful. It should help someone
                        make a better launch decision quickly, with enough
                        confidence to act.
                      </p>
                    </aside>
                  </div>
                </div>
              </section>
            </div>

            <div className="bg-[color:color-mix(in_oklab,var(--paper)_76%,white)]">
              <div className="grid gap-4 px-3 py-3 sm:px-4 sm:py-4">
                <UrlIntakeForm />

                <section className="rounded-[2rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_90%,white)] p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                    What makes the output useful
                  </p>
                  <div className="mt-4 grid gap-4">
                    {principles.map((item) => (
                      <article
                        key={item.label}
                        className="grid gap-2 border-t border-[var(--line)] pt-4 first:border-t-0 first:pt-0 sm:grid-cols-[8rem_minmax(0,1fr)]"
                      >
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                          {item.label}
                        </p>
                        <p className="text-sm leading-7 text-[var(--ink)]">
                          {item.detail}
                        </p>
                      </article>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
