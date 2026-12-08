import { clientIp, type NewsletterDeps } from "./handle-signup";
import { consumeRateLimit } from "./rate-limit";
import { subscribeToNewsletter } from "./subscribe";
import { verifyTurnstileToken } from "./turnstile";

export function createNewsletterDeps(request: Request): NewsletterDeps {
  const ip = clientIp(request);
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();

  return {
    now: () => Date.now(),
    ip,
    signingSecret: process.env.NEWSLETTER_SIGNING_SECRET,
    turnstileSecret,
    turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    subscribe: (email) => subscribeToNewsletter(email),
    verifyTurnstile: (token) =>
      verifyTurnstileToken(token, ip, turnstileSecret ?? ""),
    consume: consumeRateLimit,
  };
}
