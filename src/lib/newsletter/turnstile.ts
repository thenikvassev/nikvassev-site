const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export async function verifyTurnstile(options: {
  token: string;
  secret: string;
  ip?: string;
  fetchImpl: typeof fetch;
}): Promise<boolean> {
  const body = new URLSearchParams();
  body.set("secret", options.secret);
  body.set("response", options.token);
  if (options.ip && options.ip !== "unknown") body.set("remoteip", options.ip);

  const response = await options.fetchImpl(SITEVERIFY, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) return false;
  const payload: unknown = await response.json();
  return (
    !!payload &&
    typeof payload === "object" &&
    "success" in payload &&
    (payload as { success?: unknown }).success === true
  );
}
