"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { MSG, type SignupMessage } from "@/lib/newsletter/constants";
import { TurnstileField } from "./TurnstileField";

type Props = {
  variant?: "light" | "dark";
  /** Unique field id when more than one form is on the page. */
  id?: string;
};

type Status = "idle" | "loading" | "success" | "error";

const KNOWN_ERRORS = new Set<string>(Object.values(MSG));

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isSignupMessage(value: unknown): value is SignupMessage {
  return typeof value === "string" && KNOWN_ERRORS.has(value);
}

export function NewsletterForm({ variant = "light", id }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const submittingRef = useRef(false);
  const startedAt = useRef(Date.now());
  const faxRef = useRef<HTMLInputElement>(null);
  const turnstileToken = useRef("");
  const challengeRef = useRef<Promise<string | null>>(Promise.resolve(null));

  const isDark = variant === "dark";
  const isLoading = status === "loading";
  const emailId = id ?? `email-${variant}`;
  const errorId = `${emailId}-error`;
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

  useEffect(() => {
    let cancelled = false;
    challengeRef.current = fetch("/api/newsletter", {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    })
      .then(async (response) => {
        if (cancelled || !response.ok) return null;
        const payload: unknown = await response.json();
        if (!payload || typeof payload !== "object" || !("token" in payload)) return null;
        const token = (payload as { token: unknown }).token;
        return typeof token === "string" ? token : null;
      })
      .catch(() => null);

    return () => {
      cancelled = true;
    };
  }, []);

  async function waitForTurnstile() {
    if (!turnstileSiteKey || turnstileToken.current) return;
    const deadline = Date.now() + 4000;
    while (!turnstileToken.current && Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current) return;

    const trimmed = email.trim();
    if (!trimmed || !isValidEmail(trimmed)) {
      setStatus("error");
      setError(MSG.invalidEmail);
      return;
    }

    submittingRef.current = true;
    setStatus("loading");
    setError(null);

    try {
      const [token] = await Promise.all([challengeRef.current, waitForTurnstile()]);
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email: trimmed,
          fax_number: faxRef.current?.value ?? "",
          token,
          startedAt: startedAt.current,
          turnstileToken: turnstileToken.current || undefined,
        }),
      });

      const payload: unknown = await response.json().catch(() => null);
      if (response.ok && payload && typeof payload === "object" && (payload as { ok?: unknown }).ok === true) {
        setEmail("");
        setError(null);
        setStatus("success");
        return;
      }

      const serverError =
        payload && typeof payload === "object" && "error" in payload
          ? (payload as { error: unknown }).error
          : null;
      setError(isSignupMessage(serverError) ? serverError : MSG.generic);
      setStatus("error");
    } catch {
      setError(MSG.generic);
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  }

  if (status === "success") {
    return (
      <p
        className={`rounded-full px-4 py-3 text-sm ${
          isDark ? "bg-cream text-forest" : "bg-forest text-white"
        }`}
        role="status"
        aria-live="polite"
      >
        Thanks. You are on the list for Systems Over Hustle.
      </p>
    );
  }

  return (
    <div className="w-full">
      <form
        onSubmit={onSubmit}
        className="relative flex w-full flex-col gap-3 sm:flex-row"
        aria-label="Subscribe to Systems Over Hustle"
        aria-busy={isLoading}
      >
        <label htmlFor={emailId} className="sr-only">
          Email address
        </label>
        <input
          id={emailId}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          disabled={isLoading}
          aria-invalid={status === "error"}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setError(null);
            }
          }}
          className={`min-w-0 flex-1 rounded-full border-2 px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-70 ${
            isDark
              ? "border-tan bg-cream text-forest placeholder:text-ink-faint focus:ring-white/50 focus:ring-offset-forest-dark"
              : "border-forest bg-cream text-forest placeholder:text-ink-faint focus:ring-forest/40 focus:ring-offset-cream"
          }`}
        />
        <button
          type="submit"
          disabled={isLoading}
          className={
            isDark
              ? "pill-btn shrink-0 bg-forest text-white hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-70"
              : "pill-btn-primary shrink-0 disabled:cursor-not-allowed disabled:opacity-70"
          }
        >
          {isLoading ? "Subscribing…" : "Subscribe"}
        </button>
        <div
          className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden whitespace-nowrap border-0 p-0"
          aria-hidden="true"
        >
          <label htmlFor={`${emailId}-fax`}>Fax number</label>
          <input
            ref={faxRef}
            id={`${emailId}-fax`}
            type="text"
            name="fax_number"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </div>
        <TurnstileField
          onToken={(token) => {
            turnstileToken.current = token;
          }}
        />
      </form>
      <p
        id={errorId}
        role="alert"
        aria-live="assertive"
        className={`mt-2 text-sm ${
          error ? (isDark ? "text-white/85" : "text-ink-muted") : "sr-only"
        }`}
      >
        {error ?? ""}
      </p>
    </div>
  );
}
