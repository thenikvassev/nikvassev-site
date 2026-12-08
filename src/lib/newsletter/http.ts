import { FILL_COOKIE, messages } from "./constants";
import {
  fillCookie,
  readCookie,
  readIssuedAt,
  sealIssuedAt,
} from "./cookie";
import { submitSignup, type SignupResult } from "./signup";

type Logger = {
  warn: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
};

const defaultLog: Logger = console;

let warnedUnsigned = false;

export type HandlerOverrides = {
  now?: number;
  fetchImpl?: typeof fetch;
  log?: Logger;
};

export function buildChallengeResponse(
  now: number,
  secret: string | undefined,
  secure: boolean,
): Response {
  const value = secret ? sealIssuedAt(now, secret) : String(now);
  return json(200, { ok: true }, {
    "Set-Cookie": fillCookie(value, secure),
    "Cache-Control": "no-store",
  });
}

export async function handleNewsletterPost(
  request: Request,
  overrides: HandlerOverrides = {},
): Promise<Response> {
  const now = overrides.now ?? Date.now();
  const log = overrides.log ?? defaultLog;
  const secret = clean(process.env.NEWSLETTER_COOKIE_SECRET);
  if (!secret && !warnedUnsigned) {
    warnedUnsigned = true;
    log.warn(
      "NEWSLETTER_COOKIE_SECRET is not set. Fill-time cookies are not signed.",
    );
  }

  let payload: unknown = null;
  try {
    const text = await request.text();
    if (text.length > 10_000) {
      return signupResponse({
        status: 400,
        body: { ok: false, error: messages.invalidEmail },
      });
    }
    payload = text ? JSON.parse(text) : null;
  } catch {
    return signupResponse({
      status: 400,
      body: { ok: false, error: messages.invalidEmail },
    });
  }

  const body = payload && typeof payload === "object" ? payload : {};
  const record = body as Record<string, unknown>;
  const cookie = readIssuedAt(
    readCookie(request.headers.get("cookie"), FILL_COOKIE),
    secret,
    now,
  );

  const result = await submitSignup(
    {
      email: record.email,
      company: record.company,
      website: record.website,
      honeypot: record.soh_hp,
      issuedAt: cookie.status === "ok" ? cookie.issuedAt : null,
      cookieStatus: cookie.status,
      turnstileToken: record.turnstileToken,
      ip: clientIp(request),
    },
    {
      now,
      env: {
        nitrosendApiKey: clean(process.env.NITROSEND_API_KEY),
        turnstileSecret: clean(process.env.TURNSTILE_SECRET_KEY),
      },
      fetchImpl: overrides.fetchImpl ?? fetch,
      log,
    },
  );

  return signupResponse(result);
}

export function resetUnsignedCookieWarningForTests() {
  warnedUnsigned = false;
}

function signupResponse(result: SignupResult): Response {
  const headers: Record<string, string> = { "Cache-Control": "no-store" };
  if (result.retryAfterSeconds) {
    headers["Retry-After"] = String(result.retryAfterSeconds);
  }
  return json(result.status, result.body, headers);
}

function json(
  status: number,
  body: unknown,
  extra: Record<string, string> = {},
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...extra },
  });
}

function clientIp(request: Request): string {
  const real = request.headers.get("x-real-ip")?.trim();
  if (real) return real;
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return "unknown";
}

function clean(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}
