import * as cheerio from "cheerio";

import { ReviewInputError } from "@/lib/review/errors";
import type { PageSnapshot } from "@/lib/review/types";

function cleanText(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function uniqueTexts(values: string[]) {
  return Array.from(
    new Set(values.map(cleanText).filter((value) => value.length > 0)),
  );
}

function getCallToActions($: cheerio.CheerioAPI) {
  const actionWords = [
    "start",
    "book",
    "try",
    "join",
    "talk",
    "contact",
    "buy",
    "subscribe",
    "sign",
    "request",
    "see",
    "watch",
    "launch",
    "get",
  ];

  const texts = $("a, button, input[type='submit']")
    .map((_, element) => {
      const node = $(element);
      return cleanText(
        node.is("input") ? node.attr("value") ?? "" : node.text(),
      );
    })
    .get()
    .filter((value) => value.length > 0 && value.length <= 36)
    .filter((value) =>
      actionWords.some((word) => value.toLowerCase().includes(word)),
    );

  return uniqueTexts(texts).slice(0, 5);
}

export async function probePublicPage(url: URL): Promise<PageSnapshot> {
  let response: Response;

  try {
    response = await fetch(url, {
      headers: {
        "user-agent":
          "ProofPackBot/0.1 (+https://github.com/Rajeev-SG/proof-pack)",
      },
      signal: AbortSignal.timeout(8_000),
    });
  } catch {
    throw new ReviewInputError(
      "That page could not be reached from the server. Make sure the URL is public and reachable.",
      502,
    );
  }

  if (!response.ok) {
    throw new ReviewInputError(
      `The page responded with ${response.status}. Proof Pack only works with reachable public pages.`,
      502,
    );
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html")) {
    throw new ReviewInputError(
      "That URL did not return an HTML page. Proof Pack currently reviews public webpages only.",
      415,
    );
  }

  const markup = await response.text();
  const $ = cheerio.load(markup);
  const bodyText = cleanText($("body").text());
  const primaryHeading = cleanText($("h1").first().text()) || null;
  const paragraphSamples = uniqueTexts(
    $("main p, article p, section p, p")
      .map((_, element) => $(element).text())
      .get(),
  ).slice(0, 3);

  const imageNodes = $("img").toArray();
  const missingAltCount = imageNodes.filter((element) => {
    const alt = $(element).attr("alt");
    return alt === undefined;
  }).length;

  return {
    normalizedUrl: url.toString(),
    pageTitle: cleanText($("title").first().text()) || null,
    pageDescription:
      cleanText($("meta[name='description']").attr("content") ?? "") || null,
    primaryHeading,
    secondaryHeadings: uniqueTexts(
      $("h2, h3")
        .map((_, element) => $(element).text())
        .get(),
    ).slice(0, 6),
    callToActions: getCallToActions($),
    paragraphSamples,
    lang: $("html").attr("lang") ?? null,
    hasViewport: $("meta[name='viewport']").length > 0,
    navLinkCount: uniqueTexts(
      $("header a, nav a")
        .map((_, element) => $(element).text())
        .get(),
    ).length,
    imageCount: imageNodes.length,
    missingAltCount,
    bodyWordCount: bodyText.length > 0 ? bodyText.split(/\s+/).length : 0,
    h1WordCount: primaryHeading ? primaryHeading.split(/\s+/).length : 0,
  };
}
