/** Nitrosend list that receives Systems Over Hustle signups. */
export const NEWSLETTER_LIST_ID = 10418;

/**
 * Recorded on contacts this server creates, so later signups can be
 * separated from the untagged public-key flood.
 */
export const NEWSLETTER_SOURCE = "nikvassev.com";

/** How long the form must have been open before a signup is accepted. */
export const MIN_FILL_MS = 2000;

/** Challenge tokens and client timestamps older than this are rejected. */
export const MAX_AGE_MS = 12 * 60 * 60 * 1000;

/** Signup attempts allowed per IP inside {@link SIGNUP_WINDOW_MS}. */
export const SIGNUP_LIMIT = 5;

export const SIGNUP_WINDOW_MS = 15 * 60 * 1000;

/** Page loads that may request a challenge per IP. Higher than the signup cap. */
export const CHALLENGE_LIMIT = 120;

export const CHALLENGE_WINDOW_MS = 15 * 60 * 1000;

export const MSG = {
  invalidEmail: "Please enter a valid email address.",
  tooFast: "Please wait a moment and try again.",
  expired: "Please refresh the page and try again.",
  rateLimited: "Too many attempts. Please try again in a few minutes.",
  generic: "Something went wrong. Please try again.",
} as const;

export type SignupMessage = (typeof MSG)[keyof typeof MSG];
