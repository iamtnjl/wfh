import { NextResponse } from "next/server";
import { getCtaUrl, setCtaUrl } from "@/lib/cta";

export async function GET() {
  const ctaUrl = await getCtaUrl();

  return NextResponse.json({ ctaUrl });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { ctaUrl?: string };

    if (!body.ctaUrl) {
      return NextResponse.json(
        { error: "CTA URL is required." },
        { status: 400 },
      );
    }

    const ctaUrl = await setCtaUrl(body.ctaUrl);

    return NextResponse.json({ ctaUrl });
  } catch (error) {
    const message =
      error instanceof TypeError
        ? "Please enter a valid URL."
        : error instanceof Error
          ? error.message
          : "Could not save CTA URL.";

    return NextResponse.json({ error: message }, { status: 400 });
  }
}
