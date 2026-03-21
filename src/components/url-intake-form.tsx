"use client";

import { useState } from "react";

import type { ChecklistItem, ReviewPack } from "@/lib/review/types";

type ReviewSuccess = {
  status: "complete";
  normalizedUrl: string;
  snapshot: {
    primaryHeading: string | null;
    pageDescription: string | null;
    paragraphSamples: string[];
  };
  review: ReviewPack;
};

type IntakeState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | ReviewSuccess;

const examples = [
  "http://info.cern.ch",
  "http://neverssl.com",
  "https://www.notion.so",
];

export function UrlIntakeForm() {
  const [url, setUrl] = useState("");
  const [state, setState] = useState<IntakeState>({ status: "idle" });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ status: "loading" });

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const payload = (await response.json()) as
        | ReviewSuccess
        | { error: string };

      if (!response.ok || "error" in payload) {
        setState({
          status: "error",
          message:
            "error" in payload ? payload.error : "Unexpected review error.",
        });
        return;
      }

      setState(payload);
    } catch {
      setState({
        status: "error",
        message:
          "Proof Pack could not reach the review endpoint. Try again in a moment.",
      });
    }
  }

  return (
    <div className="space-y-3">
      <form
        onSubmit={handleSubmit}
        className="rounded-[2rem] border border-[var(--line)] bg-[var(--paper)] p-5 shadow-[0_24px_60px_-42px_var(--shadow)] sm:p-6"
      >
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
            Review desk
          </p>
          <div className="space-y-2">
            <p className="font-[family-name:var(--font-display)] text-[2rem] leading-tight text-[var(--ink)]">
              Paste a public page and get the pack on the right track.
            </p>
            <p className="text-sm leading-7 text-[var(--muted)]">
              Use a real marketing, product, or launch page. Local, private,
              and internal addresses are blocked on purpose.
            </p>
          </div>
        </div>
        <label
          htmlFor="review-url"
          className="mt-5 block text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]"
        >
          Public webpage URL
        </label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            id="review-url"
            name="review-url"
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="https://yourlaunchpage.com"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            className="min-h-12 flex-1 rounded-[1.15rem] border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color:color-mix(in_oklab,var(--accent-soft)_82%,white)]"
            aria-describedby="review-help"
            required
          />
          <button
            type="submit"
            disabled={state.status === "loading"}
            className="min-h-12 rounded-[1.15rem] bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--paper)] transition hover:translate-y-[-1px] hover:bg-[color:color-mix(in_oklab,var(--ink)_88%,black)] disabled:cursor-wait disabled:opacity-70"
          >
            {state.status === "loading" ? "Checking page..." : "Start review"}
          </button>
        </div>
        <p id="review-help" className="mt-3 text-sm leading-7 text-[var(--muted)]">
          Proof Pack reads visible page signals only, then turns them into a
          concise launch-review pack you can act on quickly.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => setUrl(example)}
              className="rounded-full border border-[var(--line)] px-3 py-1 transition hover:border-[var(--accent)] hover:text-[var(--ink)]"
            >
              {example}
            </button>
          ))}
        </div>
      </form>

      <section
        aria-live="polite"
        className="rounded-[2rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_86%,white)] p-5 sm:p-6"
      >
        {state.status === "idle" && (
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              After submit
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-display)] text-2xl leading-tight text-[var(--ink)]">
                  The generated review pack appears here.
                </p>
                <p className="text-sm leading-7 text-[var(--muted)]">
                  Expect a score, a summary, a hierarchy critique, a compact
                  checklist, and three concrete improvement suggestions.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--paper)] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                  Typical flow
                </p>
                <ol className="mt-3 space-y-2 text-sm leading-7 text-[var(--ink)]">
                  <li>1. Paste a live page URL.</li>
                  <li>2. Review the summary and clarity verdict.</li>
                  <li>3. Fix the top risks and run it again.</li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {state.status === "loading" && (
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              Building review pack
            </p>
            <p className="font-[family-name:var(--font-display)] text-2xl leading-tight text-[var(--ink)]">
              Pulling the visible signals into a launch memo.
            </p>
            <p className="text-sm leading-7 text-[var(--muted)]">
              Validating the URL, extracting page signals, and generating the
              first-pass critique.
            </p>
          </div>
        )}

        {state.status === "error" && (
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
              Intake blocked
            </p>
            <p className="font-[family-name:var(--font-display)] text-2xl leading-tight text-[var(--ink)]">
              {state.message}
            </p>
            <p className="text-sm leading-7 text-[var(--muted)]">
              Try a public HTTPS page with a normal marketing or product
              landing-page structure.
            </p>
          </div>
        )}

        {state.status === "complete" && (
          <div className="space-y-5">
            <div className="grid gap-3 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
              <div className="rounded-[1.6rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--accent-soft)_54%,white)] p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                  Ship readiness
                </p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-[3.4rem] leading-none text-[var(--ink)]">
                  {state.review.score.value}
                  <span className="ml-1 text-2xl text-[var(--muted)]">/100</span>
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                  {state.review.score.label}
                </p>
              </div>

              <div className="rounded-[1.6rem] border border-[var(--line)] bg-[var(--paper)] p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                  Score explanation
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--ink)]">
                  {state.review.score.explanation}
                </p>
              </div>
            </div>

            <div className="grid gap-3 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <article className="rounded-[1.6rem] border border-[var(--line)] bg-[var(--paper)] p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                  Summary
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--ink)]">
                  {state.review.summary}
                </p>
              </article>

              <article className="rounded-[1.6rem] border border-[var(--line)] bg-[var(--paper)] p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                  Observed facts
                </p>
                <dl className="mt-3 grid gap-3 text-sm leading-7 text-[var(--ink)]">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                      Normalized URL
                    </dt>
                    <dd>{state.normalizedUrl}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                      Primary heading
                    </dt>
                    <dd>{state.snapshot.primaryHeading ?? "No H1 detected"}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                      Description
                    </dt>
                    <dd>
                      {state.snapshot.pageDescription ?? "No meta description found"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                      CTA labels
                    </dt>
                    <dd>
                      {state.review.signals.callToActions.length > 0
                        ? state.review.signals.callToActions.join(", ")
                        : "No obvious CTA labels detected"}
                    </dd>
                  </div>
                </dl>
              </article>
            </div>

            <article className="rounded-[1.6rem] border border-[var(--line)] bg-[var(--paper)] p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                Hierarchy and clarity
              </p>
              <p className="mt-3 font-semibold leading-7 text-[var(--ink)]">
                {state.review.hierarchyCritique.verdict}
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--ink)]">
                {state.review.hierarchyCritique.observations.map((observation) => (
                  <li key={observation} className="border-t border-[var(--line)] pt-3">
                    {observation}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {state.review.hierarchyCritique.inference}
              </p>
            </article>

            <div className="grid gap-3 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <article className="rounded-[1.6rem] border border-[var(--line)] bg-[var(--paper)] p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                  Accessibility and mobile checklist
                </p>
                <div className="mt-4 grid gap-3">
                  {state.review.checklist.map((item) => (
                    <ChecklistRow key={item.title} item={item} />
                  ))}
                </div>
              </article>

              <article className="rounded-[1.6rem] border border-[var(--line)] bg-[var(--paper)] p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                  Improve next
                </p>
                <div className="mt-4 grid gap-3">
                  {state.review.suggestions.map((suggestion, index) => (
                    <div
                      key={suggestion.title}
                      className="rounded-[1.2rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--accent-soft)_24%,white)] p-4"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                        Suggestion {index + 1}
                      </p>
                      <p className="mt-2 font-semibold text-[var(--ink)]">
                        {suggestion.title}
                      </p>
                      <p className="mt-1 text-sm leading-7 text-[var(--muted)]">
                        {suggestion.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function ChecklistRow({ item }: { item: ChecklistItem }) {
  return (
    <div className="rounded-[1.2rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_82%,white)] p-4">
      <div className="flex items-center justify-between gap-4">
        <p className="font-semibold text-[var(--ink)]">{item.title}</p>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${
            item.status === "pass"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-800"
          }`}
        >
          {item.status}
        </span>
      </div>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
        {item.category}
      </p>
      <p className="mt-1 text-[var(--muted)]">{item.detail}</p>
    </div>
  );
}
