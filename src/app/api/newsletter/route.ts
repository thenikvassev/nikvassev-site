import { handleNewsletterChallenge, handleNewsletterSignup } from "@/lib/newsletter/handle-signup";
import { createNewsletterDeps } from "@/lib/newsletter/server-deps";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  return handleNewsletterChallenge(request, createNewsletterDeps(request));
}

export function POST(request: Request) {
  return handleNewsletterSignup(request, createNewsletterDeps(request));
}
