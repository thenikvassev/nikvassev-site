import { afterEach, describe, expect, it, vi } from "vitest";
import { NEWSLETTER_LIST_ID, NEWSLETTER_SOURCE } from "./constants";
import { NewsletterRequestError, subscribeToNewsletter } from "./subscribe";

const KEY = "nskey_live_test_only";

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function mockFetch(handler: (url: string, init: RequestInit | undefined) => Response) {
  return vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    return handler(url, init);
  });
}

describe("subscribeToNewsletter", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("does not call Nitrosend when the server key is missing", async () => {
    const fetchImpl = mockFetch(() => jsonResponse({}));
    await expect(
      subscribeToNewsletter("ada@example.com", {
        fetchImpl: fetchImpl as typeof fetch,
        env: {},
      }),
    ).rejects.toBeInstanceOf(NewsletterRequestError);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("creates a new contact on list 10418 with a source tag", async () => {
    const calls: { url: string; body: unknown }[] = [];
    const fetchImpl = mockFetch((url, init) => {
      const body = init?.body ? JSON.parse(String(init.body)) : null;
      calls.push({ url, body });
      if (init?.method === "POST") return jsonResponse({ id: 1, subscribed_email: true }, 201);
      return jsonResponse([]);
    });

    await subscribeToNewsletter("ada@example.com", {
      fetchImpl: fetchImpl as typeof fetch,
      env: { NITROSEND_API_KEY: KEY },
    });

    expect(calls).toHaveLength(2);
    expect(calls[0]?.url).toContain("/v1/my/contacts?search=");
    expect(calls[1]?.url).toBe("https://api.nitrosend.com/v1/my/contacts");
    expect(calls[1]?.body).toEqual({
      email: "ada@example.com",
      list_ids: [NEWSLETTER_LIST_ID],
      source: NEWSLETTER_SOURCE,
      opt_in: true,
    });
    const authorization = new Headers(
      (fetchImpl.mock.calls[1]?.[1] as RequestInit | undefined)?.headers,
    ).get("authorization");
    expect(authorization).toBe(`Bearer ${KEY}`);
  });

  it("does not opt an unsubscribed address back in", async () => {
    const fetchImpl = mockFetch((url, init) => {
      if (init?.method === "POST") return jsonResponse({ id: 1 }, 200);
      return jsonResponse([{ email: "ada@example.com", subscribed_email: false }]);
    });

    await subscribeToNewsletter("ada@example.com", {
      fetchImpl: fetchImpl as typeof fetch,
      env: { NITROSEND_API_KEY: KEY },
    });

    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("adds an already-subscribed address to the list without sending opt_in", async () => {
    let posted: unknown;
    const fetchImpl = mockFetch((url, init) => {
      if (init?.method === "POST") {
        posted = JSON.parse(String(init.body));
        return jsonResponse({ id: 9 }, 200);
      }
      return jsonResponse([{ email: "ada@example.com", subscribed_email: true }]);
    });

    await subscribeToNewsletter("ada@example.com", {
      fetchImpl: fetchImpl as typeof fetch,
      env: { NITROSEND_API_KEY: KEY, NITROSEND_BRAND_SID: "brand-sid" },
    });

    expect(posted).toEqual({
      email: "ada@example.com",
      list_ids: [NEWSLETTER_LIST_ID],
    });
    const headers = new Headers((fetchImpl.mock.calls[0]?.[1] as RequestInit).headers);
    expect(headers.get("x-brand-sid")).toBe("brand-sid");
  });
});
