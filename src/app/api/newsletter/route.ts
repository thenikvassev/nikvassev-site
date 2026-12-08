import { handleNewsletterPost } from "@/lib/newsletter/http";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function POST(request: Request) {
  return handleNewsletterPost(request);
}
