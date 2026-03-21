import { ReviewInputError } from "@/lib/review/errors";

type ProbeResult = {
  pageTitle: string | null;
  pageDescription: string | null;
};

function extractTagContent(markup: string, tagName: string) {
  const match = markup.match(
    new RegExp(`<${tagName}[^>]*>([^<]*)<\\/${tagName}>`, "i"),
  );

  return match?.[1]?.trim() || null;
}

function extractMetaDescription(markup: string) {
  const match = markup.match(
    /<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i,
  );

  return match?.[1]?.trim() || null;
}

export async function probePublicPage(url: URL): Promise<ProbeResult> {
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

  return {
    pageTitle: extractTagContent(markup, "title"),
    pageDescription: extractMetaDescription(markup),
  };
}
