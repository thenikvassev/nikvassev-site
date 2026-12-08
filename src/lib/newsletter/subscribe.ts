import { MSG, NEWSLETTER_LIST_ID, NEWSLETTER_SOURCE } from "./constants";

const CONTACTS_URL = "https://api.nitrosend.com/v1/my/contacts";

export class NewsletterRequestError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "NewsletterRequestError";
    this.status = status;
  }
}

type FetchImpl = typeof fetch;

type ContactRow = {
  email?: unknown;
  subscribed_email?: unknown;
};

/**
 * Add a consented address to the newsletter list with the server API key.
 *
 * `opt_in` is sent only when the address is new, so an existing unsubscribe
 * stays in place. A delivery suppression is never cleared. The public website
 * endpoint is not used: it accepts the key that was shipped in the browser.
 */
export async function subscribeToNewsletter(
  email: string,
  options?: { fetchImpl?: FetchImpl; env?: NodeJS.ProcessEnv },
): Promise<void> {
  const env = options?.env ?? process.env;
  const apiKey = env.NITROSEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("[newsletter] NITROSEND_API_KEY is not set");
    throw new NewsletterRequestError(MSG.generic, 503);
  }

  const fetchImpl = options?.fetchImpl ?? fetch;
  const headers = authHeaders(apiKey, env.NITROSEND_BRAND_SID);

  const existing = await findContact(email, fetchImpl, headers);
  if (existing && !existing.subscribedEmail) {
    return;
  }

  const payload = existing
    ? { email, list_ids: [NEWSLETTER_LIST_ID] }
    : {
        email,
        list_ids: [NEWSLETTER_LIST_ID],
        source: NEWSLETTER_SOURCE,
        opt_in: true,
      };

  const response = await fetchImpl(CONTACTS_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (response.status === 200 || response.status === 201) return;

  if (response.status === 422) {
    throw new NewsletterRequestError(MSG.invalidEmail, 400);
  }
  if (response.status === 429) {
    throw new NewsletterRequestError(MSG.rateLimited, 429);
  }

  console.error("[newsletter] Nitrosend signup failed", response.status);
  throw new NewsletterRequestError(MSG.generic, 502);
}

function authHeaders(apiKey: string, brandSid: string | undefined): Record<string, string> {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    Accept: "application/json",
    "Content-Type": "application/json",
  };
  const brand = brandSid?.trim();
  if (brand) headers["X-Brand-SID"] = brand;
  return headers;
}

async function findContact(
  email: string,
  fetchImpl: FetchImpl,
  headers: Record<string, string>,
): Promise<{ subscribedEmail: boolean } | null> {
  const url = new URL(CONTACTS_URL);
  url.searchParams.set("search", email);
  url.searchParams.set("limit", "20");

  let response: Response;
  try {
    response = await fetchImpl(url, { headers, cache: "no-store" });
  } catch (error) {
    console.error("[newsletter] Nitrosend lookup failed", error instanceof Error ? error.name : "unknown");
    throw new NewsletterRequestError(MSG.generic, 502);
  }

  if (!response.ok) {
    console.error("[newsletter] Nitrosend lookup failed", response.status);
    throw new NewsletterRequestError(MSG.generic, 502);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new NewsletterRequestError(MSG.generic, 502);
  }

  const rows = contactRows(payload);
  for (const row of rows) {
    if (typeof row.email === "string" && row.email.toLowerCase() === email) {
      return { subscribedEmail: row.subscribed_email === true };
    }
  }
  return null;
}

function contactRows(payload: unknown): ContactRow[] {
  if (Array.isArray(payload)) return payload as ContactRow[];
  if (payload && typeof payload === "object" && "data" in payload) {
    const data = (payload as { data: unknown }).data;
    if (Array.isArray(data)) return data as ContactRow[];
  }
  return [];
}
