import { createHmac, timingSafeEqual } from "node:crypto";
import { CLOCK_SKEW_MS, FILL_COOKIE, MAX_FILL_MS } from "./constants";

export type IssuedAtRead =
  | { status: "ok"; issuedAt: number }
  | { status: "missing" }
  | { status: "invalid" };

export function sealIssuedAt(issuedAt: number, secret: string): string {
  const signature = createHmac("sha256", secret)
    .update(String(issuedAt))
    .digest("base64url");
  return `${issuedAt}.${signature}`;
}

export function readIssuedAt(
  value: string | undefined,
  secret: string | undefined,
  now: number,
): IssuedAtRead {
  if (!value) return { status: "missing" };

  const dot = value.indexOf(".");
  if (!secret) {
    const raw = dot === -1 ? value : value.slice(0, dot);
    const issuedAt = Number(raw);
    if (!Number.isInteger(issuedAt)) return { status: "invalid" };
    if (issuedAt > now + CLOCK_SKEW_MS) return { status: "invalid" };
    if (now - issuedAt > MAX_FILL_MS) return { status: "invalid" };
    return { status: "ok", issuedAt };
  }

  if (dot <= 0) return { status: "invalid" };
  const issuedAt = Number(value.slice(0, dot));
  const signature = value.slice(dot + 1);
  if (!Number.isInteger(issuedAt) || !signature) return { status: "invalid" };

  const expected = createHmac("sha256", secret)
    .update(String(issuedAt))
    .digest("base64url");
  if (!safeEqual(signature, expected)) return { status: "invalid" };
  if (issuedAt > now + CLOCK_SKEW_MS) return { status: "invalid" };
  if (now - issuedAt > MAX_FILL_MS) return { status: "invalid" };
  return { status: "ok", issuedAt };
}

export function readCookie(
  header: string | null,
  name = FILL_COOKIE,
): string | undefined {
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const trimmed = part.trim();
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    if (trimmed.slice(0, eq) === name) return trimmed.slice(eq + 1);
  }
  return undefined;
}

export function fillCookie(value: string, secure: boolean): string {
  const pieces = [
    `${FILL_COOKIE}=${value}`,
    "HttpOnly",
    "Path=/",
    "SameSite=Lax",
    `Max-Age=${Math.floor(MAX_FILL_MS / 1000)}`,
  ];
  if (secure) pieces.push("Secure");
  return pieces.join("; ");
}

function safeEqual(actual: string, expected: string) {
  const left = Buffer.from(actual);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}
