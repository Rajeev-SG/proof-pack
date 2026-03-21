import { describe, expect, it } from "vitest";

import { buildReviewPack } from "@/lib/review/generate";

describe("buildReviewPack", () => {
  it("returns a complete deterministic review pack with three suggestions", () => {
    const pack = buildReviewPack({
      normalizedUrl: "https://example.com",
      pageTitle: "Example Product",
      pageDescription: null,
      primaryHeading: "The easiest way to launch faster with less guesswork",
      secondaryHeadings: ["Why teams switch", "Pricing"],
      callToActions: ["Start free", "Book demo", "Learn more", "Contact sales"],
      paragraphSamples: ["A short sample paragraph."],
      lang: null,
      hasViewport: false,
      navLinkCount: 9,
      imageCount: 3,
      missingAltCount: 1,
      bodyWordCount: 90,
      h1WordCount: 9,
    });

    expect(pack.suggestions).toHaveLength(3);
    expect(pack.checklist).toHaveLength(4);
    expect(pack.score.value).toBeLessThan(82);
    expect(pack.hierarchyCritique.observations.length).toBeGreaterThan(0);
  });
});
