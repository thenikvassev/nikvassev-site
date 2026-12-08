import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FILL_COOKIE, MIN_FILL_MS, NEWSLETTER_LIST_ID, messages } from "./constants";
import { readIssuedAt, sealIssuedAt } from "./cookie";
import { buildChallengeResponse, handleNewsletterPost, resetUnsignedCookieWarningForTests } from "./http";
import { resetNewsletterStateForTests } from "./signup";

const SECRET = "test-cookie-secret";
const NOW = 1_700_000_000_000;
const here = path.dirname(fileURLToPath(import.meta.url));

beforeEach(() => {
  resetNewsletterStateForTests();
  resetUnsignedCookieWarningForTests();
  process.env.NITROSEND_API_KEY = "nskey_live_test";
  process.env.NEWSLETTER_COOKIE_SECRET = SECRET;
  delete process.env.TURNSTILE_SECRET_KEY;
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("newsletter signup", () => {
  it("creates a new contact on list 10418 with a source tag", async () => {
    const fetchImpl = mockNitrosend({ contacts: [] });
    const response = await post("203.0.113.10", "ada@example.com", fetchImpl);

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });
    const created = fetchImpl.mock.calls.filter(([, init]) => init?.method === "POST");
    expect(created).toHaveLength(1);
    const [url, init] = created[0];
    expect(String(url)).toBe("https://api.nitrosend.com/v1/my/contacts");
    expect(new Headers(init?.headers).get("Authorization")).toBe(
      "Bearer nskey_live_test",
    );
    expect(JSON.parse(String(init?.body))).toEqual({
      email: "ada@example.com",
      source: "nikvassev.com",
      list_ids: [NEWSLETTER_LIST_ID],
      data: { signup_source: "nikvassev.com" },
    });
    expect(String(url)).not.toContain("/v1/public/contacts");
  });

  it("does not call Nitrosend when the honeypot is filled", async () => {
    const fetchImpl = mockNitrosend({ contacts: [] });
    const response = await post("203.0.113.11", "ada@example.com", fetchImpl, {
      company: "Acme Bot Co",
    });

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("rejects a submit that arrives before the minimum fill time", async () => {
    const fetchImpl = mockNitrosend({ contacts: [] });
    const response = await post("203.0.113.12", "ada@example.com", fetchImpl, {
      ageMs: MIN_FILL_MS - 1,
    });

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: messages.tooFast,
    });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("rate limits repeated submits from the same IP", async () => {
    const fetchImpl = mockNitrosend({ contacts: [] });
    const ip = "203.0.113.13";
    for (let n = 1; n <= 5; n += 1) {
      const response = await post(ip, `person${n}@example.com`, fetchImpl);
      expect(response.status).toBe(200);
    }

    const blocked = await post(ip, "person6@example.com", fetchImpl);
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBeTruthy();
    await expect(blocked.json()).resolves.toEqual({
      ok: false,
      error: messages.rateLimited,
    });
    const posts = fetchImpl.mock.calls.filter(([, init]) => init?.method === "POST");
    expect(posts).toHaveLength(5);
  });

  it("adds an existing contact to the list without creating a new one", async () => {
    const fetchImpl = mockNitrosend({
      contacts: [{ email: "ada@example.com", list_ids: [7] }],
    });
    const response = await post("203.0.113.14", "ada@example.com", fetchImpl);

    expect(response.status).toBe(200);
    const urls = fetchImpl.mock.calls.map(([url, init]) => `${init?.method ?? "GET"} ${url}`);
    expect(urls).toEqual([
      "GET https://api.nitrosend.com/v1/my/contacts?search=ada%40example.com&limit=20",
      "POST https://api.nitrosend.com/v1/my/lists/10418/contacts/bulk",
    ]);
    const body = JSON.parse(String(fetchImpl.mock.calls[1][1]?.body));
    expect(body).toEqual({ action: "add", emails: ["ada@example.com"] });
  });

  it("leaves someone who is already on the list untouched", async () => {
    const fetchImpl = mockNitrosend({
      contacts: [{ email: "ada@example.com", list_ids: [NEWSLETTER_LIST_ID] }],
    });
    const response = await post("203.0.113.15", "Ada@Example.com", fetchImpl);

    expect(response.status).toBe(200);
    expect(fetchImpl.mock.calls.map(([, init]) => init?.method ?? "GET")).toEqual([
      "GET",
    ]);
  });

  it("rejects a forged fill-time cookie", async () => {
    const fetchImpl = mockNitrosend({ contacts: [] });
    const response = await handleNewsletterPost(
      request("203.0.113.16", { email: "ada@example.com" }, `${NOW - 60_000}.forged`),
      { now: NOW, fetchImpl, log: silentLog },
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: messages.refresh,
    });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("skips Turnstile when the secret is missing and requires it when set", async () => {
    const open = mockNitrosend({ contacts: [] });
    const withoutSecret = await post("203.0.113.17", "ada@example.com", open);
    expect(withoutSecret.status).toBe(200);
    expect(open).toHaveBeenCalled();

    resetNewsletterStateForTests();
    process.env.TURNSTILE_SECRET_KEY = "turnstile-secret";
    const closed = mockNitrosend({ contacts: [] });
    const withSecret = await post("203.0.113.18", "ada@example.com", closed);
    expect(withSecret.status).toBe(400);
    expect(closed).not.toHaveBeenCalled();
  });

  it("signs the challenge cookie", () => {
    const response = buildChallengeResponse(NOW - 5_000, SECRET, true);
    const cookie = response.headers.get("Set-Cookie") ?? "";
    expect(cookie).toContain("HttpOnly");
    expect(cookie).toContain("Secure");
    const value = cookie.slice(FILL_COOKIE.length + 1).split(";")[0];
    expect(readIssuedAt(value, SECRET, NOW)).toEqual({
      status: "ok",
      issuedAt: NOW - 5_000,
    });
    expect(readIssuedAt(sealIssuedAt(NOW - 5_000, "other-secret"), SECRET, NOW)).toEqual({
      status: "invalid",
    });
  });
});

it("does not ship the public website key in source", () => {
  const src = path.resolve(here, "../..");
  const leaked = filesUnder(src).filter(
    (file) =>
      !file.endsWith(".test.ts") &&
      readFileSync(file, "utf8").includes("wpkey_live_"),
  );
  expect(leaked).toEqual([]);
});

function post(
  ip: string,
  email: string,
  fetchImpl: ReturnType<typeof mockNitrosend>,
  options: { company?: string; ageMs?: number } = {},
) {
  const age = options.ageMs ?? 5_000;
  return handleNewsletterPost(
    request(
      ip,
      { email, company: options.company ?? "" },
      sealIssuedAt(NOW - age, SECRET),
    ),
    { now: NOW, fetchImpl, log: silentLog },
  );
}

function request(ip: string, body: unknown, cookieValue: string) {
  return new Request("https://nikvassev.com/api/newsletter", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-real-ip": ip,
      cookie: `${FILL_COOKIE}=${cookieValue}`,
    },
    body: JSON.stringify(body),
  });
}

function mockNitrosend(options: { contacts: Array<{ email: string; list_ids: number[] }> }) {
  return vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const method = init?.method ?? "GET";
    if (method === "GET" && url.startsWith("https://api.nitrosend.com/v1/my/contacts?")) {
      return Response.json(options.contacts);
    }
    if (method === "POST" && url === "https://api.nitrosend.com/v1/my/contacts") {
      const body = JSON.parse(String(init?.body)) as { email: string; source: string };
      return Response.json(
        { email: body.email, source: body.source, list_ids: [NEWSLETTER_LIST_ID] },
        { status: 201 },
      );
    }
    if (
      method === "POST" &&
      url === `https://api.nitrosend.com/v1/my/lists/${NEWSLETTER_LIST_ID}/contacts/bulk`
    ) {
      return Response.json({ action: "add", added: [JSON.parse(String(init?.body)).emails[0]] });
    }
    throw new Error(`unexpected Nitrosend call ${method} ${url}`);
  });
}

const silentLog = { warn() {}, error() {} };

function filesUnder(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return filesUnder(full);
    return [full];
  });
}
