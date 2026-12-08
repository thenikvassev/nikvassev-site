import { readdirSync, readFileSync, statSync } from "fs";
import path from "path";
import { describe, expect, it, vi } from "vitest";
import { signChallenge } from "./challenge";
import { MSG, SIGNUP_LIMIT } from "./constants";
import { handleNewsletterSignup, type NewsletterDeps } from "./handle-signup";
import { createRateLimiter } from "./rate-limit";

const NOW = 1_700_000_000_000;
const SECRET = "test-signing-secret";

function deps(overrides: Partial<NewsletterDeps> = {}): NewsletterDeps {
  const limiter = createRateLimiter();
  return {
    now: () => NOW,
    ip: "203.0.113.10",
    signingSecret: SECRET,
    turnstileSecret: undefined,
    turnstileSiteKey: undefined,
    subscribe: vi.fn(async () => {}),
    verifyTurnstile: vi.fn(async () => true),
    consume: limiter.consume,
    ...overrides,
  };
}

function agedToken(ageMs: number, secret = SECRET) {
  return signChallenge(secret, NOW - ageMs);
}

function post(body: unknown, options: NewsletterDeps) {
  return handleNewsletterSignup(
    new Request("https://nikvassev.com/api/newsletter", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    }),
    options,
  );
}

describe("newsletter signup", () => {
  it("accepts a normal signup and forwards the normalized email", async () => {
    const subscribe = vi.fn(async () => {});
    const options = deps({ subscribe });

    const response = await post(
      {
        email: "Ada@Example.com ",
        fax_number: "",
        token: agedToken(5_000),
        startedAt: NOW,
      },
      options,
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });
    expect(subscribe).toHaveBeenCalledTimes(1);
    expect(subscribe).toHaveBeenCalledWith("ada@example.com");
  });

  it("accepts a honeypot hit without creating a contact", async () => {
    const subscribe = vi.fn(async () => {});
    const response = await post(
      {
        email: "bot@example.com",
        fax_number: "555-0100",
        token: agedToken(5_000),
      },
      deps({ subscribe }),
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });
    expect(subscribe).not.toHaveBeenCalled();
  });

  it("rejects a submit that arrives before the form has been open", async () => {
    const subscribe = vi.fn(async () => {});
    const response = await post(
      {
        email: "fast@example.com",
        fax_number: "",
        token: agedToken(200),
      },
      deps({ subscribe }),
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ ok: false, error: MSG.tooFast });
    expect(subscribe).not.toHaveBeenCalled();
  });

  it("rate limits repeated signups from the same IP", async () => {
    const subscribe = vi.fn(async () => {});
    const options = deps({ subscribe });

    for (let attempt = 0; attempt < SIGNUP_LIMIT; attempt += 1) {
      const response = await post(
        {
          email: `person${attempt}@example.com`,
          fax_number: "",
          token: agedToken(5_000),
        },
        options,
      );
      expect(response.status).toBe(200);
    }

    const blocked = await post(
      {
        email: "one-more@example.com",
        fax_number: "",
        token: agedToken(5_000),
      },
      options,
    );

    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("retry-after")).toBeTruthy();
    await expect(blocked.json()).resolves.toEqual({ ok: false, error: MSG.rateLimited });
    expect(subscribe).toHaveBeenCalledTimes(SIGNUP_LIMIT);
  });

  it("falls back to the client timestamp when no signing secret is configured", async () => {
    const subscribe = vi.fn(async () => {});
    const options = deps({ subscribe, signingSecret: undefined });

    const tooFast = await post(
      { email: "fast@example.com", fax_number: "", startedAt: NOW - 100 },
      options,
    );
    expect(tooFast.status).toBe(400);

    const accepted = await post(
      { email: "slow@example.com", fax_number: "", startedAt: NOW - 5_000 },
      options,
    );
    expect(accepted.status).toBe(200);
    expect(subscribe).toHaveBeenCalledTimes(1);
  });

  it("skips Turnstile when the keys are missing and enforces it when both are set", async () => {
    const skipped = vi.fn(async () => {});
    const open = await post(
      { email: "ada@example.com", fax_number: "", token: agedToken(5_000) },
      deps({ subscribe: skipped }),
    );
    expect(open.status).toBe(200);
    expect(skipped).toHaveBeenCalledTimes(1);

    const blockedSubscribe = vi.fn(async () => {});
    const blocked = await post(
      { email: "ada@example.com", fax_number: "", token: agedToken(5_000) },
      deps({
        subscribe: blockedSubscribe,
        turnstileSiteKey: "site-key",
        turnstileSecret: "secret-key",
        verifyTurnstile: async () => false,
      }),
    );
    expect(blocked.status).toBe(400);
    expect(blockedSubscribe).not.toHaveBeenCalled();

    const allowedSubscribe = vi.fn(async () => {});
    const allowed = await post(
      {
        email: "ada@example.com",
        fax_number: "",
        token: agedToken(5_000),
        turnstileToken: "token-from-widget",
      },
      deps({
        subscribe: allowedSubscribe,
        turnstileSiteKey: "site-key",
        turnstileSecret: "secret-key",
        verifyTurnstile: async (token) => token === "token-from-widget",
      }),
    );
    expect(allowed.status).toBe(200);
    expect(allowedSubscribe).toHaveBeenCalledWith("ada@example.com");
  });
});

describe("client bundle", () => {
  it("does not ship the Nitrosend website key or the public signup endpoint", () => {
    const root = path.resolve(__dirname, "../../..");
    const source = readTree(path.join(root, "src"));
    expect(source).not.toContain("wpkey_live_");
    expect(source).not.toContain("@nitrosend/sdk");
    expect(source).not.toContain("/v1/public/contacts");
  });
});

function readTree(directory: string): string {
  const parts: string[] = [];
  for (const entry of readdirSync(directory)) {
    const full = path.join(directory, entry);
    const info = statSync(full);
    if (info.isDirectory()) {
      parts.push(readTree(full));
    } else if (/\.(ts|tsx|js|jsx)$/.test(entry) && !entry.endsWith(".test.ts")) {
      parts.push(readFileSync(full, "utf8"));
    }
  }
  return parts.join("\n");
}
