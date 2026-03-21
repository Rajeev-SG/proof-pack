import { NextResponse } from "next/server";

import { ReviewInputError } from "@/lib/review/errors";
import { buildReviewPack } from "@/lib/review/generate";
import { probePublicPage } from "@/lib/review/probe";
import { normalizePublicUrl } from "@/lib/review/url";

export async function POST(request: Request) {
  try {
    const { url } = (await request.json()) as { url?: unknown };

    const normalizedUrl = normalizePublicUrl(
      typeof url === "string" ? url : "",
    );
    const snapshot = await probePublicPage(normalizedUrl);
    const review = buildReviewPack(snapshot);

    return NextResponse.json({
      status: "complete" as const,
      normalizedUrl: normalizedUrl.toString(),
      snapshot,
      review,
    });
  } catch (error) {
    if (error instanceof ReviewInputError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      {
        error:
          "Proof Pack could not review that page right now. Check the URL and try again.",
      },
      { status: 500 },
    );
  }
}
