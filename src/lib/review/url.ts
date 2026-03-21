import { ReviewInputError } from "@/lib/review/errors";

const blockedHostnames = new Set(["localhost", "127.0.0.1", "::1"]);
const privateIpv4Pattern =
  /^(10\.|127\.|169\.254\.|172\.(1[6-9]|2\d|3[0-1])\.|192\.168\.)/;

function looksLikeDomain(value: string) {
  return /^[a-z0-9.-]+\.[a-z]{2,}/i.test(value);
}

export function normalizePublicUrl(input: string) {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new ReviewInputError("Enter a public webpage URL to review.", 400);
  }

  const candidate = trimmed.includes("://")
    ? trimmed
    : looksLikeDomain(trimmed)
      ? `https://${trimmed}`
      : trimmed;

  let url: URL;
  try {
    url = new URL(candidate);
  } catch {
    throw new ReviewInputError("Enter a valid public URL.", 400);
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new ReviewInputError("Only http and https URLs are supported.", 400);
  }

  const hostname = url.hostname.toLowerCase();
  if (
    blockedHostnames.has(hostname) ||
    privateIpv4Pattern.test(hostname) ||
    hostname.endsWith(".local")
  ) {
    throw new ReviewInputError(
      "Proof Pack only reviews public pages, not localhost or private network URLs.",
      400,
    );
  }

  return url;
}
