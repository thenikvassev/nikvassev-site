const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export function turnstileConfigured(siteKey: string | undefined, secret: string | undefined) {
  return Boolean(siteKey?.trim() && secret?.trim());
}

export async function verifyTurnstileToken(
  token: string,
  ip: string,
  secret: string,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  if (!token.trim()) return false;

  const body = new URLSearchParams();
  body.set("secret", secret);
  body.set("response", token);
  if (ip && ip !== "unknown") body.set("remoteip", ip);

  try {
    const response = await fetchImpl(SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    });
    if (!response.ok) return false;
    const payload: unknown = await response.json();
    return Boolean(
      payload &&
        typeof payload === "object" &&
        "success" in payload &&
        (payload as { success: unknown }).success === true,
    );
  } catch (error) {
    console.error("[newsletter] Turnstile verification failed", errorName(error));
    return false;
  }
}

function errorName(error: unknown) {
  return error instanceof Error ? error.name : "unknown";
}
