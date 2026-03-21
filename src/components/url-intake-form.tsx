"use client";

import { useState } from "react";

type IntakeSuccess = {
  status: "reachable";
  normalizedUrl: string;
  pageTitle: string | null;
  pageDescription: string | null;
};

type IntakeState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | IntakeSuccess;

const examples = [
  "https://example.com",
  "https://www.notion.so",
  "https://stripe.com",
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
        | IntakeSuccess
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
              You will see the intake result here before the deeper review pack
              lands in the next slice.
            </p>
          </div>
        )}

        {state.status === "loading" && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              Checking reachability
            </p>
            <p className="text-sm leading-7 text-[var(--ink)]">
              Validating the URL, confirming it is public, and attempting a live
              server-side fetch.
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

        {state.status === "reachable" && (
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
                Intake confirmed
              </p>
              <p className="font-[family-name:var(--font-display)] text-2xl leading-tight text-[var(--ink)]">
                Proof Pack reached the page and is ready for the full review
                pass.
              </p>
            </div>
            <dl className="grid gap-3 border-t border-[var(--line)] pt-4 text-sm leading-7 text-[var(--ink)]">
              <div>
                <dt className="text-[var(--muted)]">Normalized URL</dt>
                <dd>{state.normalizedUrl}</dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Detected title</dt>
                <dd>{state.pageTitle ?? "No title tag found"}</dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Detected description</dt>
                <dd>{state.pageDescription ?? "No meta description found"}</dd>
              </div>
            </dl>
          </div>
        )}
      </section>
    </div>
  );
}
