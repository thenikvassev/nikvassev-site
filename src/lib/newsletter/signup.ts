import {
  CLOCK_SKEW_MS,
  EMAIL_RATE_LIMIT,
  EMAIL_RATE_WINDOW_MS,
  IP_RATE_LIMIT,
  IP_RATE_WINDOW_MS,
  MAX_FILL_MS,
  MIN_FILL_MS,
  NEWSLETTER_LIST_ID,
  messages,
} from "./constants";
import { normalizeEmail } from "./email";
import {
  NitrosendClient,
  NitrosendRequestError,
  readListIds,
} from "./nitrosend";
import { rateLimit, resetRateLimits } from "./rate-limit";
import { verifyTurnstile } from "./turnstile";

export type SignupInput = {
  email: unknown;
  company: unknown;
  website: unknown;
  honeypot: unknown;
  /** Epoch ms from the fill-time cookie. Null when the cookie is missing or forged. */
  issuedAt: number | null;
  cookieStatus: "ok" | "missing" | "invalid";
  turnstileToken: unknown;
  ip: string;
};

export type SignupResult = {
  status: number;
  body: { ok: true } | { ok: false; error: string };
  retryAfterSeconds?: number;
};

export type NewsletterEnv = {
  nitrosendApiKey?: string;
  turnstileSecret?: string;
};

type Logger = {
  warn: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
};

type Deps = {
  env: NewsletterEnv;
  now: number;
  fetchImpl: typeof fetch;
  log: Logger;
};

export function resetNewsletterStateForTests() {
  resetRateLimits();
}

export function honeypotFilled(...values: unknown[]): boolean {
  return values.some((value) => fieldFilled(value));
}

export async function submitSignup(
  input: SignupInput,
  deps: Deps,
): Promise<SignupResult> {
  const ipLimit = rateLimit(
    `ip:${input.ip || "unknown"}`,
    IP_RATE_LIMIT,
    IP_RATE_WINDOW_MS,
    deps.now,
  );

  if (honeypotFilled(input.company, input.website, input.honeypot)) {
    return { status: 200, body: { ok: true } };
  }

  if (!ipLimit.ok) {
    return {
      status: 429,
      body: { ok: false, error: messages.rateLimited },
      retryAfterSeconds: ipLimit.retryAfterSeconds,
    };
  }

  const fill = checkFillTime(input, deps.now);
  if (fill) return fill;

  const email = normalizeEmail(input.email);
  if (!email) {
    return { status: 400, body: { ok: false, error: messages.invalidEmail } };
  }

  const emailLimit = rateLimit(
    `email:${email}`,
    EMAIL_RATE_LIMIT,
    EMAIL_RATE_WINDOW_MS,
    deps.now,
  );
  if (!emailLimit.ok) {
    return {
      status: 429,
      body: { ok: false, error: messages.rateLimited },
      retryAfterSeconds: emailLimit.retryAfterSeconds,
    };
  }

  const turnstile = await checkTurnstile(input, deps);
  if (turnstile) return turnstile;

  const apiKey = deps.env.nitrosendApiKey?.trim();
  if (!apiKey || apiKey.startsWith("wpkey_")) {
    deps.log.error(
      apiKey
        ? "NITROSEND_API_KEY is a public website key. Refusing newsletter signup."
        : "NITROSEND_API_KEY is not set. Refusing newsletter signup.",
    );
    return { status: 500, body: { ok: false, error: messages.generic } };
  }

  const client = new NitrosendClient(apiKey, deps.fetchImpl);
  try {
    await addToNewsletter(client, email);
  } catch (error) {
    if (error instanceof NitrosendRequestError) {
      deps.log.error("newsletter signup failed", { status: error.status });
    } else {
      deps.log.error("newsletter signup failed", {
        message: error instanceof Error ? error.message : "unknown",
      });
    }
    return { status: 502, body: { ok: false, error: messages.generic } };
  }

  return { status: 200, body: { ok: true } };
}

function checkFillTime(input: SignupInput, now: number): SignupResult | null {
  if (input.cookieStatus === "missing") {
    return { status: 400, body: { ok: false, error: messages.tooFast } };
  }
  const issuedAt = input.issuedAt;
  if (input.cookieStatus === "invalid" || issuedAt == null || !Number.isFinite(issuedAt)) {
    return { status: 400, body: { ok: false, error: messages.refresh } };
  }
  if (issuedAt > now + CLOCK_SKEW_MS) {
    return { status: 400, body: { ok: false, error: messages.refresh } };
  }
  const age = now - issuedAt;
  if (age < MIN_FILL_MS) {
    return { status: 400, body: { ok: false, error: messages.tooFast } };
  }
  if (age > MAX_FILL_MS) {
    return { status: 400, body: { ok: false, error: messages.refresh } };
  }
  return null;
}

async function checkTurnstile(
  input: SignupInput,
  deps: Deps,
): Promise<SignupResult | null> {
  const secret = deps.env.turnstileSecret?.trim();
  if (!secret) return null;

  const token =
    typeof input.turnstileToken === "string" ? input.turnstileToken.trim() : "";
  if (!token) {
    return { status: 400, body: { ok: false, error: messages.generic } };
  }

  try {
    const passed = await verifyTurnstile({
      token,
      secret,
      ip: input.ip,
      fetchImpl: deps.fetchImpl,
    });
    if (!passed) {
      return { status: 400, body: { ok: false, error: messages.generic } };
    }
  } catch (error) {
    deps.log.error("turnstile verification failed", {
      message: error instanceof Error ? error.message : "unknown",
    });
    return { status: 503, body: { ok: false, error: messages.generic } };
  }
  return null;
}

async function addToNewsletter(client: NitrosendClient, email: string) {
  const existing = await client.findByEmail(email);
  if (existing) {
    if (existing.listIds.includes(NEWSLETTER_LIST_ID)) return;
    await client.addToNewsletter(email);
    return;
  }

  const created = await client.createOnNewsletter(email);
  if (created.status !== 201 && created.status !== 200) {
    throw new NitrosendRequestError("create_failed", created.status);
  }
  const listIds = readListIds(created.body);
  if (!listIds?.includes(NEWSLETTER_LIST_ID)) {
    await client.addToNewsletter(email);
  }
}

function fieldFilled(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.some((item) => fieldFilled(item));
  return true;
}
