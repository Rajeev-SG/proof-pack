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
    <div className="space-y-4">
      <form
        onSubmit={handleSubmit}
        className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--paper)] p-4 shadow-[0_20px_50px_-36px_var(--shadow)] sm:p-5"
      >
        <label
          htmlFor="review-url"
          className="block text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]"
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
          Public URLs only for now. Private pages, localhosts, and internal IPs
          are rejected on purpose.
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
        className="rounded-[1.75rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--paper)_84%,white)] p-5"
      >
        {state.status === "idle" && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              After submit
            </p>
            <p className="font-[family-name:var(--font-display)] text-2xl leading-tight text-[var(--ink)]">
              You will see the generated review pack here.
            </p>
          </div>
        )}

        {state.status === "loading" && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              Building review pack
            </p>
            <p className="text-sm leading-7 text-[var(--ink)]">
              Validating the URL, extracting page signals, and generating the
              first-pass critique.
            </p>
          </div>
        )}

        {state.status === "error" && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
              Intake blocked
            </p>
            <p className="font-[family-name:var(--font-display)] text-2xl leading-tight text-[var(--ink)]">
              {state.message}
            </p>
          </div>
        )}

        {state.status === "complete" && (
          <div className="space-y-4">
            <div className="rounded-[1.5rem] border border-[var(--line)] bg-[color:color-mix(in_oklab,var(--accent-soft)_44%,white)] p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                    Review pack
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-3xl leading-tight text-[var(--ink)] sm:text-4xl">
                    {state.review.score.value}/100
                  </p>
                </div>
                <div className="max-w-md space-y-2">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                    {state.review.score.label}
                  </p>
                  <p className="text-sm leading-7 text-[var(--ink)]">
                    {state.review.score.explanation}
                  </p>
                </div>
              </div>
            </div>
            <article className="space-y-2 border-t border-[var(--line)] pt-4 text-sm leading-7 text-[var(--ink)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                Summary
              </p>
              <p>{state.review.summary}</p>
            </article>
            <article className="space-y-3 border-t border-[var(--line)] pt-4 text-sm leading-7 text-[var(--ink)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                Hierarchy and clarity
              </p>
              <p>{state.review.hierarchyCritique.verdict}</p>
              <ul className="space-y-2">
                {state.review.hierarchyCritique.observations.map((observation) => (
                  <li key={observation}>- {observation}</li>
                ))}
              </ul>
              <p className="text-[var(--muted)]">
                {state.review.hierarchyCritique.inference}
              </p>
            </article>
            <article className="space-y-3 border-t border-[var(--line)] pt-4 text-sm leading-7 text-[var(--ink)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                Accessibility and mobile checklist
              </p>
              <div className="grid gap-3">
                {state.review.checklist.map((item) => (
                  <ChecklistRow key={item.title} item={item} />
                ))}
              </div>
            </article>
            <article className="space-y-3 border-t border-[var(--line)] pt-4 text-sm leading-7 text-[var(--ink)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                Improve next
              </p>
              <div className="grid gap-3">
                {state.review.suggestions.map((suggestion, index) => (
                  <div
                    key={suggestion.title}
                    className="rounded-[1.15rem] border border-[var(--line)] bg-white/60 p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                      Suggestion {index + 1}
                    </p>
                    <p className="mt-2 font-semibold text-[var(--ink)]">
                      {suggestion.title}
                    </p>
                    <p className="mt-1 text-[var(--muted)]">{suggestion.detail}</p>
                  </div>
                ))}
              </div>
            </article>
            <article className="space-y-3 border-t border-[var(--line)] pt-4 text-sm leading-7 text-[var(--ink)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                Observed facts
              </p>
              <dl className="grid gap-3">
                <div>
                  <dt className="text-[var(--muted)]">Normalized URL</dt>
                  <dd>{state.normalizedUrl}</dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">Primary heading</dt>
                  <dd>{state.snapshot.primaryHeading ?? "No H1 detected"}</dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">Description</dt>
                  <dd>
                    {state.snapshot.pageDescription ?? "No meta description found"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">CTA labels</dt>
                  <dd>
                    {state.review.signals.callToActions.length > 0
                      ? state.review.signals.callToActions.join(", ")
                      : "No obvious CTA labels detected"}
                  </dd>
                </div>
              </dl>
            </article>
          </div>
        )}
      </section>
    </div>
  );
}

function ChecklistRow({ item }: { item: ChecklistItem }) {
  return (
    <div className="rounded-[1.15rem] border border-[var(--line)] bg-white/60 p-4">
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
