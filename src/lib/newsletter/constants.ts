/** Systems Over Hustle list. Same list the public form used. */
export const NEWSLETTER_LIST_ID = 10418;

/** Stored on the contact so later bot signups can be separated from the site. */
export const SIGNUP_SOURCE = "nikvassev.com";

export const FILL_COOKIE = "soh_fill";

/** A person still has to type or paste an address. Instant posts are bots. */
export const MIN_FILL_MS = 2_000;

/** A tab left open all afternoon can still subscribe. Older cookies must refresh. */
export const MAX_FILL_MS = 2 * 60 * 60 * 1000;

export const CLOCK_SKEW_MS = 5_000;

export const IP_RATE_LIMIT = 5;
export const IP_RATE_WINDOW_MS = 10 * 60 * 1000;

export const EMAIL_RATE_LIMIT = 3;
export const EMAIL_RATE_WINDOW_MS = 60 * 60 * 1000;

export const messages = {
  invalidEmail: "Please enter a valid email address.",
  tooFast: "Please wait a moment and try again.",
  rateLimited: "Too many attempts. Please wait a few minutes and try again.",
  refresh: "Please refresh the page and try again.",
  generic: "Something went wrong. Please try again.",
} as const;
