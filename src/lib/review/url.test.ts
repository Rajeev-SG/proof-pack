import { describe, expect, it } from "vitest";

import { ReviewInputError } from "@/lib/review/errors";
import { normalizePublicUrl } from "@/lib/review/url";

describe("normalizePublicUrl", () => {
  it("adds https when the input looks like a bare domain", () => {
    expect(normalizePublicUrl("example.com").toString()).toBe(
      "https://example.com/",
    );
  });

  it("rejects localhost", () => {
    expect(() => normalizePublicUrl("http://localhost:3000")).toThrowError(
      ReviewInputError,
    );
  });

  it("rejects obviously invalid input", () => {
    expect(() => normalizePublicUrl("not a url")).toThrowError(
      "Enter a valid public URL.",
    );
  });
});
