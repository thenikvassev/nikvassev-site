"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { messages } from "@/lib/newsletter/constants";
import { turnstileToken } from "@/lib/newsletter/turnstile-client";

type Props = {
  variant?: "light" | "dark";
  /** Unique field id when more than one form is on the page. */
  id?: string;
};

type Status = "idle" | "loading" | "success" | "error";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function NewsletterForm({ variant = "light", id }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const submittingRef = useRef(false);
  const companyRef = useRef<HTMLInputElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);

  const isDark = variant === "dark";
  const isLoading = status === "loading";
  const emailId = id ?? `email-${variant}`;
  const errorId = `${emailId}-error`;

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/newsletter/challenge", {
      method: "GET",
      credentials: "same-origin",
      cache: "no-store",
      signal: controller.signal,
    }).catch(() => {
      // A missing cookie is reported when the person submits.
    });
    return () => controller.abort();
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (submittingRef.current) return;

    const trimmed = email.trim();
    if (!trimmed || !isValidEmail(trimmed)) {
      setStatus("error");
      setError(messages.invalidEmail);
      return;
    }

    submittingRef.current = true;
    setStatus("loading");
    setError(null);

    try {
      let token: string | null = null;
      if (turnstileSiteKey && turnstileRef.current) {
        token = await turnstileToken(turnstileSiteKey, turnstileRef.current);
      }

      const response = await fetch("/api/newsletter", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          company: companyRef.current?.value ?? "",
          turnstileToken: token,
        }),
      });
      const payload: unknown = await response.json().catch(() => null);
      const accepted =
        response.ok &&
        !!payload &&
        typeof payload === "object" &&
        "ok" in payload &&
        (payload as { ok?: unknown }).ok === true;
      if (!accepted) {
        const message =
          payload &&
          typeof payload === "object" &&
          "error" in payload &&
          typeof (payload as { error?: unknown }).error === "string"
            ? (payload as { error: string }).error
            : messages.generic;
        setError(message);
        setStatus("error");
        return;
      }
      setEmail("");
      setError(null);
      setStatus("success");
    } catch {
      setError(messages.generic);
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
    <div className="relative w-full">
      <form
        onSubmit={onSubmit}
        className="flex w-full flex-col gap-3 sm:flex-row"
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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label>
            Company
            <input
              ref={companyRef}
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              defaultValue=""
              data-1p-ignore="true"
              data-lpignore="true"
              data-form-type="other"
              className="h-px w-px border-0 p-0"
            />
          </label>
        </div>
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
      </form>
      <div ref={turnstileRef} />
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
