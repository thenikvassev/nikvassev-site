import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { MAX_AGE_MS, MIN_FILL_MS } from "./constants";

export type ChallengeRead =
  | { ok: true; issuedAt: number }
  | { ok: false; reason: "invalid" | "too_fast" | "expired" };

export function signChallenge(secret: string, issuedAt: number): string {
  const payload = Buffer.from(
    JSON.stringify({ iat: issuedAt, n: randomBytes(8).toString("hex") }),
    "utf8",
  ).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function readChallenge(secret: string, token: string, now: number): ChallengeRead {
  const dot = token.indexOf(".");
  if (dot <= 0 || dot !== token.lastIndexOf(".")) {
    return { ok: false, reason: "invalid" };
  }

  const payload = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  const expected = createHmac("sha256", secret).update(payload).digest("base64url");
  const actualBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expected);
  if (actualBuf.length !== expectedBuf.length || !timingSafeEqual(actualBuf, expectedBuf)) {
    return { ok: false, reason: "invalid" };
  }

  let issuedAt: number;
  try {
    const parsed: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!parsed || typeof parsed !== "object" || !("iat" in parsed)) {
      return { ok: false, reason: "invalid" };
    }
    issuedAt = (parsed as { iat: unknown }).iat as number;
  } catch {
    return { ok: false, reason: "invalid" };
  }

  if (typeof issuedAt !== "number" || !Number.isFinite(issuedAt)) {
    return { ok: false, reason: "invalid" };
  }

  return ageResult(now - issuedAt);
}

export function readClientTimestamp(startedAt: unknown, now: number): ChallengeRead {
  if (typeof startedAt !== "number" || !Number.isFinite(startedAt)) {
    return { ok: false, reason: "invalid" };
  }
  return ageResult(now - startedAt);
}

function ageResult(ageMs: number): ChallengeRead {
  if (ageMs < MIN_FILL_MS) return { ok: false, reason: "too_fast" };
  if (ageMs > MAX_AGE_MS) return { ok: false, reason: "expired" };
  return { ok: true, issuedAt: 0 };
}
