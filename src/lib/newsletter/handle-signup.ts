import { readChallenge, readClientTimestamp, signChallenge } from "./challenge";
import {
  CHALLENGE_LIMIT,
  CHALLENGE_WINDOW_MS,
  MSG,
  SIGNUP_LIMIT,
  SIGNUP_WINDOW_MS,
  type SignupMessage,
} from "./constants";
import type { RateLimitResult } from "./rate-limit";
import { NewsletterRequestError } from "./subscribe";
import { turnstileConfigured } from "./turnstile";

export type NewsletterDeps = {
  now: () => number;
  ip: string;
  signingSecret: string | undefined;
  turnstileSecret: string | undefined;
  turnstileSiteKey: string | undefined;
  subscribe: (email: string) => Promise<void>;
  verifyTurnstile: (token: string) => Promise<boolean>;
  consume: (bucket: string, now: number, limit: number, windowMs: number) => RateLimitResult;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function handleNewsletterChallenge(_request: Request, deps: NewsletterDeps): Response {
  const secret = deps.signingSecret?.trim();
  if (!secret) {
    return json({ token: null });
  }

  const limit = deps.consume(`challenge:${deps.ip}`, deps.now(), CHALLENGE_LIMIT, CHALLENGE_WINDOW_MS);
  if (!limit.ok) {
    return json({ ok: false, error: MSG.rateLimited }, 429, {
      "Retry-After": String(limit.retryAfterSeconds),
    });
  }

  return json({ token: signChallenge(secret, deps.now()) });
}

export async function handleNewsletterSignup(request: Request, deps: NewsletterDeps): Promise<Response> {
  const body = await readBody(request);
  if (!body) {
    return json({ ok: false, error: MSG.generic }, 400);
  }

  const email = normalizeEmail(body.email);
  if (!email) {
    return json({ ok: false, error: MSG.invalidEmail }, 400);
  }

  const limit = deps.consume(`signup:${deps.ip}`, deps.now(), SIGNUP_LIMIT, SIGNUP_WINDOW_MS);
  if (!limit.ok) {
    return json({ ok: false, error: MSG.rateLimited }, 429, {
      "Retry-After": String(limit.retryAfterSeconds),
    });
  }

  if (honeypotTripped(body)) {
    return json({ ok: true });
  }

  const timing = checkTiming(body, deps);
  if (!timing.ok) {
    return json({ ok: false, error: timing.error }, 400);
  }

  if (turnstileConfigured(deps.turnstileSiteKey, deps.turnstileSecret)) {
    const token = typeof body.turnstileToken === "string" ? body.turnstileToken : "";
    const passed = await deps.verifyTurnstile(token);
    if (!passed) {
      return json({ ok: false, error: MSG.generic }, 400);
    }
  }

  try {
    await deps.subscribe(email);
  } catch (error) {
    if (error instanceof NewsletterRequestError) {
      return json({ ok: false, error: error.message }, error.status);
    }
    console.error("[newsletter] signup failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, error: MSG.generic }, 502);
  }

  return json({ ok: true });
}

function checkTiming(
  body: Record<string, unknown>,
  deps: NewsletterDeps,
): { ok: true } | { ok: false; error: SignupMessage } {
  const secret = deps.signingSecret?.trim();
  const result = secret
    ? readChallenge(secret, typeof body.token === "string" ? body.token : "", deps.now())
    : readClientTimestamp(body.startedAt, deps.now());

  if (result.ok) return { ok: true };
  if (result.reason === "too_fast") return { ok: false, error: MSG.tooFast };
  if (result.reason === "expired") return { ok: false, error: MSG.expired };
  return { ok: false, error: MSG.generic };
}

function honeypotTripped(body: Record<string, unknown>) {
  const value = body.fax_number;
  if (value == null) return false;
  if (typeof value !== "string") return true;
  return value.trim() !== "";
}

function normalizeEmail(value: unknown) {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) return null;
  return email;
}

async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  const type = request.headers.get("content-type") ?? "";
  if (!type.toLowerCase().includes("application/json")) return null;

  let text: string;
  try {
    text = await request.text();
  } catch {
    return null;
  }
  if (!text || text.length > 8_000) return null;

  try {
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

function json(body: unknown, status = 200, extra?: Record<string, string>) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extra,
    },
  });
}

export function clientIp(request: Request) {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  const vercelIp = vercelForwarded?.split(",")[0]?.trim();
  if (vercelIp) return vercelIp;

  const forwarded = request.headers.get("x-forwarded-for");
  const forwardedIp = forwarded?.split(",")[0]?.trim();
  if (forwardedIp) return forwardedIp;

  return "unknown";
}
