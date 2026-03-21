import type { ChecklistItem, PageSnapshot, ReviewPack, Suggestion } from "@/lib/review/types";

type Issue = {
  key: string;
  points: number;
  observation: string;
  suggestion: Suggestion;
};

function unique<T>(values: T[]) {
  return Array.from(new Set(values));
}

function cleanOfferText(value: string | null) {
  if (!value) {
    return null;
  }

  return value
    .replace(/^https?:\/\/\S+\s*-\s*/i, "")
    .replace(/^https?:\/\/\S+/i, "")
    .trim();
}

function summarizeOffer(snapshot: PageSnapshot) {
  return (
    cleanOfferText(snapshot.pageDescription) ||
    cleanOfferText(snapshot.primaryHeading) ||
    cleanOfferText(snapshot.pageTitle) ||
    "a product or service with limited visible context"
  );
}

function buildIssues(snapshot: PageSnapshot) {
  const issues: Issue[] = [];

  if (!snapshot.primaryHeading) {
    issues.push({
      key: "missing-h1",
      points: 18,
      observation: "The page does not expose a clear H1 headline.",
      suggestion: {
        title: "State the primary promise in a single headline",
        detail:
          "Add one unmistakable H1 that says what the product is and who it is for before supporting copy starts.",
      },
    });
  }

  if (snapshot.h1WordCount > 12) {
    issues.push({
      key: "long-h1",
      points: 6,
      observation: "The main headline is long enough to become harder to scan on mobile.",
      suggestion: {
        title: "Shorten the hero headline",
        detail:
          "Cut the top headline to a tighter promise so a first-time visitor can parse it in one glance.",
      },
    });
  }

  if (!snapshot.pageDescription) {
    issues.push({
      key: "missing-description",
      points: 8,
      observation: "The page does not surface a meta description for a quick supporting summary.",
      suggestion: {
        title: "Add a supporting one-sentence description",
        detail:
          "Write a short supporting sentence or meta description that reinforces the headline with a clearer use case.",
      },
    });
  }

  if (snapshot.callToActions.length === 0) {
    issues.push({
      key: "missing-cta",
      points: 12,
      observation: "The page does not expose a clear primary call to action.",
      suggestion: {
        title: "Introduce one obvious next action",
        detail:
          "Make one action dominant in the hero so a visitor knows what to do immediately after understanding the pitch.",
      },
    });
  }

  if (snapshot.callToActions.length > 3) {
    issues.push({
      key: "too-many-ctas",
      points: 8,
      observation: "There are several competing calls to action, which can dilute the main journey.",
      suggestion: {
        title: "Reduce CTA competition above the fold",
        detail:
          "Promote one primary CTA and demote the rest so the visitor does not have to choose too early.",
      },
    });
  }

  if (snapshot.secondaryHeadings.length < 2) {
    issues.push({
      key: "few-signposts",
      points: 7,
      observation: "The page has limited scan-friendly section signposts beyond the hero.",
      suggestion: {
        title: "Add clearer section headings",
        detail:
          "Break the page into a few explicit sections so the argument unfolds in a more legible sequence.",
      },
    });
  }

  if (!snapshot.hasViewport) {
    issues.push({
      key: "missing-viewport",
      points: 10,
      observation: "The page is missing a viewport meta tag, which is a direct mobile-risk signal.",
      suggestion: {
        title: "Set a mobile viewport",
        detail:
          "Add a viewport meta tag so layout scaling behaves correctly on mobile devices.",
      },
    });
  }

  if (snapshot.navLinkCount > 8) {
    issues.push({
      key: "busy-navigation",
      points: 6,
      observation: "The navigation exposes many choices, which can compete with the landing-page story.",
      suggestion: {
        title: "Trim the top-level navigation",
        detail:
          "Reduce the number of top-level navigation options so the page focuses the visitor on one story and one action.",
      },
    });
  }

  if (snapshot.missingAltCount > 0) {
    issues.push({
      key: "missing-alt",
      points: 10,
      observation: "Some images are missing alt text, which weakens accessibility and content clarity.",
      suggestion: {
        title: "Add descriptive alt text to meaningful images",
        detail:
          "Write useful alt text for content-bearing images and keep decorative images intentionally empty.",
      },
    });
  }

  if (snapshot.bodyWordCount < 120) {
    issues.push({
      key: "thin-body-copy",
      points: 5,
      observation: "The page has little supporting body copy, so the promise may feel under-explained.",
      suggestion: {
        title: "Add a short proof or explanation block",
        detail:
          "Support the promise with one compact explanation or proof section so the value feels more grounded.",
      },
    });
  }

  return issues;
}

function buildChecklist(snapshot: PageSnapshot): ChecklistItem[] {
  return [
    {
      title: "Language attribute",
      category: "Accessibility",
      status: snapshot.lang ? "pass" : "risk",
      detail: snapshot.lang
        ? `HTML language is set to ${snapshot.lang}.`
        : "The root HTML element does not expose a language attribute.",
    },
    {
      title: "Image alt coverage",
      category: "Accessibility",
      status: snapshot.missingAltCount === 0 ? "pass" : "risk",
      detail:
        snapshot.imageCount === 0
          ? "No images were detected, so there is no obvious alt-text risk here."
          : snapshot.missingAltCount === 0
            ? "Detected images include alt text or appear decorative."
            : `${snapshot.missingAltCount} of ${snapshot.imageCount} detected images are missing alt text.`,
    },
    {
      title: "Viewport readiness",
      category: "Mobile",
      status: snapshot.hasViewport ? "pass" : "risk",
      detail: snapshot.hasViewport
        ? "A viewport meta tag is present."
        : "A viewport meta tag was not detected, which is a strong narrow-screen risk.",
    },
    {
      title: "Headline compression",
      category: "Mobile",
      status: snapshot.h1WordCount <= 12 ? "pass" : "risk",
      detail:
        snapshot.h1WordCount === 0
          ? "No primary headline was detected."
          : snapshot.h1WordCount <= 12
            ? `The main headline stays within ${snapshot.h1WordCount} words.`
            : `The main headline runs ${snapshot.h1WordCount} words, which may wrap heavily on smaller screens.`,
    },
  ];
}

function buildSuggestions(snapshot: PageSnapshot, issues: Issue[]) {
  const prioritized = unique(
    issues
      .sort((left, right) => right.points - left.points)
      .map((issue) => issue.suggestion),
  ).slice(0, 3);

  const fallback: Suggestion[] = [
    {
      title: "Tighten the hero narrative",
      detail:
        "Keep the top section focused on one promise, one proof point, and one primary action before secondary detail appears.",
    },
    {
      title: "Add proof before deeper explanation",
      detail:
        "Bring testimonials, logos, or product evidence closer to the hero so the pitch feels more credible earlier.",
    },
    {
      title: "Make the CTA language more explicit",
      detail:
        "Use action labels that tell the visitor what happens next instead of generic verbs such as Learn more.",
    },
  ];

  const combined = [...prioritized];
  for (const suggestion of fallback) {
    if (combined.length === 3) {
      break;
    }
    if (!combined.some((item) => item.title === suggestion.title)) {
      combined.push(suggestion);
    }
  }

  return combined.slice(0, 3);
}

export function buildReviewPack(snapshot: PageSnapshot): ReviewPack {
  const issues = buildIssues(snapshot);
  const score = Math.max(
    34,
    Math.min(96, 82 - issues.reduce((total, issue) => total + issue.points, 0)),
  );

  const label =
    score >= 78 ? "Close to ship" : score >= 62 ? "Needs a tune-up" : "Needs a sharper pass";

  const observations = issues
    .sort((left, right) => right.points - left.points)
    .slice(0, 3)
    .map((issue) => issue.observation);

  return {
    summary: `This page appears to be positioning ${summarizeOffer(snapshot)}. The primary message is carried by ${
      cleanOfferText(snapshot.primaryHeading) ||
      cleanOfferText(snapshot.pageTitle) ||
      "the page title and supporting copy"
    }, and the current page structure gives Proof Pack enough signal to infer the intended audience and next action.`,
    hierarchyCritique: {
      verdict:
        observations.length === 0
          ? "The page reads as mostly clear and self-consistent."
          : "The page has a visible core story, but the hierarchy could be sharper.",
      observations:
        observations.length > 0
          ? observations
          : [
              "The page has a visible primary heading, supporting structure, and at least one clear action.",
            ],
      inference:
        issues.length > 0
          ? "The strongest opportunity is to reduce ambiguity in the first screen and make the reading order more decisive."
          : "The current structure suggests the page is close to shareable, with no obvious first-pass hierarchy blockers.",
    },
    checklist: buildChecklist(snapshot),
    suggestions: buildSuggestions(snapshot, issues),
    score: {
      value: score,
      label,
      explanation:
        issues.length > 0
          ? `This score is based on the page signals Proof Pack could verify directly, with the biggest deductions coming from ${issues
              .sort((left, right) => right.points - left.points)
              .slice(0, 2)
              .map((issue) => issue.key.replaceAll("-", " "))
              .join(" and ")}.`
          : "This score stays high because the page exposes a clear heading structure, supporting context, and no obvious first-pass accessibility or mobile blockers.",
    },
    signals: {
      pageTitle: snapshot.pageTitle,
      primaryHeading: snapshot.primaryHeading,
      callToActions: snapshot.callToActions,
    },
  };
}
