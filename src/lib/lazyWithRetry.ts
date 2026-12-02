import { lazy, type ComponentType } from "react";

const RELOAD_KEY = "chunk-reload-at";
const ATTEMPTS = 3;
const TIMEOUT_MS = 10000;

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const id = window.setTimeout(() => reject(new Error("chunk timeout")), ms);
    p.then(
      (v) => { window.clearTimeout(id); resolve(v); },
      (e) => { window.clearTimeout(id); reject(e); },
    );
  });
}

function reloadOnce(): boolean {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (Date.now() - last < 30000) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return false;
  }
  window.location.reload();
  return true;
}

/**
 * React.lazy with a safety net. A route chunk that hangs, fails, or is gone after a new
 * deploy used to leave the page on the loading skeleton until the visitor reloaded by hand.
 * Now the import is retried, and if it still fails the page reloads itself once.
 */
export function lazyWithRetry<T extends ComponentType<Record<string, unknown>>>(factory: () => Promise<{ default: T }>) {
  return lazy(async () => {
    let lastError: unknown;
    for (let i = 0; i < ATTEMPTS; i++) {
      try {
        const mod = await withTimeout(factory(), TIMEOUT_MS);
        try { sessionStorage.removeItem(RELOAD_KEY); } catch { /* ignore */ }
        return mod;
      } catch (e) {
        lastError = e;
        await new Promise((r) => setTimeout(r, 400 * (i + 1)));
      }
    }
    if (reloadOnce()) return new Promise<{ default: T }>(() => {});
    throw lastError;
  });
}

if (typeof window !== "undefined") {
  window.addEventListener("vite:preloadError", (event) => {
    if (reloadOnce()) event.preventDefault();
  });
}
