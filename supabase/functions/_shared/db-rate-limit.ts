/**
 * Database-backed rate limit for public edge functions.
 *
 * Two layers, both counted in public.edge_rate_hits through edge_rate_take():
 *   - perKey: per address (rateLimitKey). Best effort: the platform builds X-Forwarded-For
 *     from a client-sent CF-Connecting-IP, so a visitor can still rotate this key.
 *   - global: one count for the whole function. No header changes it, so it always fires.
 * If the database can't be reached, the old in-memory limit runs instead so the chat stays up.
 */
import { allowRequest } from "./guard.ts";

export type RateRule = { bucket: string; perKey: number; global: number; windowSeconds: number };
export type RateEnv = { supabaseUrl?: string; serviceRoleKey?: string };
type FetchLike = (input: string, init: RequestInit) => Promise<Response>;

export function rateEnvFromDeno(): RateEnv {
  const deno = (globalThis as { Deno?: { env: { get(name: string): string | undefined } } }).Deno;
  return {
    supabaseUrl: deno?.env.get("SUPABASE_URL"),
    serviceRoleKey: deno?.env.get("SUPABASE_SERVICE_ROLE_KEY"),
  };
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** True when the request may go ahead. Counts the request when it does. */
export async function takeRateSlot(
  key: string,
  rule: RateRule,
  env: RateEnv,
  fetchImpl: FetchLike = fetch,
): Promise<boolean> {
  if (env.supabaseUrl && env.serviceRoleKey) {
    try {
      const res = await fetchImpl(`${env.supabaseUrl}/rest/v1/rpc/edge_rate_take`, {
        method: "POST",
        headers: {
          apikey: env.serviceRoleKey,
          Authorization: `Bearer ${env.serviceRoleKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          p_bucket: rule.bucket,
          p_key_hash: await sha256Hex(`${rule.bucket}|${key}`),
          p_per_key: rule.perKey,
          p_global: rule.global,
          p_window_seconds: rule.windowSeconds,
        }),
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) {
        const allowed = await res.json();
        if (typeof allowed === "boolean") return allowed;
      }
      console.error("rate store status", res.status);
    } catch (e) {
      console.error("rate store error", e instanceof Error ? e.name : "unknown");
    }
  }
  // Fallback (per isolate): keep both layers so rotating keys still hit the global count.
  if (!allowRequest(`${rule.bucket}:*`, rule.global)) return false;
  return allowRequest(`${rule.bucket}:${key}`, rule.perKey);
}
