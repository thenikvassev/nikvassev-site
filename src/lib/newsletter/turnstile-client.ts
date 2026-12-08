type TurnstileOptions = {
  sitekey: string;
  appearance: "interaction-only";
  execution: "execute";
  callback: (token: string) => void;
  "error-callback": () => void;
  "expired-callback": () => void;
};

type TurnstileApi = {
  render: (element: HTMLElement, options: TurnstileOptions) => string;
  execute: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let scriptPromise: Promise<void> | null = null;

/**
 * Invisible unless Cloudflare asks the visitor to interact.
 * Returns null when the script cannot load, so the server can fall back.
 */
export async function turnstileToken(
  siteKey: string,
  element: HTMLElement,
): Promise<string | null> {
  try {
    await loadTurnstile();
  } catch {
    return null;
  }
  const api = window.turnstile;
  if (!api) return null;

  return new Promise((resolve) => {
    let settled = false;
    const finish = (token: string | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      try {
        api.remove(widgetId);
      } catch {
        // The widget may already be gone after an error.
      }
      resolve(token);
    };
    const timer = window.setTimeout(() => finish(null), 10_000);
    const widgetId = api.render(element, {
      sitekey: siteKey,
      appearance: "interaction-only",
      execution: "execute",
      callback: (token) => finish(token),
      "error-callback": () => finish(null),
      "expired-callback": () => finish(null),
    });
    api.execute(widgetId);
  });
}

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("turnstile script failed"));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}
