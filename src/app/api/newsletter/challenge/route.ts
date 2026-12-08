import { buildChallengeResponse } from "@/lib/newsletter/http";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function GET(request: Request) {
  const secure =
    request.headers.get("x-forwarded-proto") === "https" ||
    new URL(request.url).protocol === "https:";
  return buildChallengeResponse(
    Date.now(),
    process.env.NEWSLETTER_COOKIE_SECRET?.trim() || undefined,
    secure,
  );
}
