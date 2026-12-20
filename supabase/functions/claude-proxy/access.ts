/**
 * Who may use the KDP writing assistant: a visitor signed in by an emailed link whose
 * email is on the KDP_MEMBER_EMAILS list. The public site key is not a sign-in.
 * Everything here runs before any AI call, and anything uncertain is refused.
 */

export type AccessEnv = { supabaseUrl?: string; anonKey?: string; memberEmails?: string };
export type Access = { ok: boolean; status: number; error: string };
type FetchLike = (input: string, init: RequestInit) => Promise<Response>;

const SIGN_IN = { ok: false, status: 401, error: "Please sign in to use this tool." };
const UNAVAILABLE = { ok: false, status: 503, error: "Member sign-in can't be checked right now. Please try again." };

export function accessEnvFromDeno(): AccessEnv {
  const deno = (globalThis as { Deno?: { env: { get(name: string): string | undefined } } }).Deno;
  return {
    supabaseUrl: deno?.env.get("SUPABASE_URL"),
    anonKey: deno?.env.get("SUPABASE_ANON_KEY"),
    memberEmails: deno?.env.get("KDP_MEMBER_EMAILS"),
  };
}

/** Emails separated by commas, spaces or new lines. Case does not matter. */
export function memberList(raw: string | undefined): Set<string> {
  return new Set((raw ?? "").split(/[\s,;]+/).map((s) => s.toLowerCase()).filter((s) => s.includes("@")));
}

/** Unverified read of a token's payload. Only used to refuse early, or after the auth server accepts it. */
function claims(token: string): { role?: unknown; amr?: unknown } | null {
  try {
    const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(part.padEnd(Math.ceil(part.length / 4) * 4, "=")));
  } catch {
    return null;
  }
}

/** The site only signs people in by email link, so a password session is never ours. */
function usedPassword(amr: unknown): boolean {
  return Array.isArray(amr) && amr.some((m) => m === "password" || (m as { method?: unknown })?.method === "password");
}

export async function checkMember(
  authorization: string | null,
  env: AccessEnv,
  fetchImpl: FetchLike = fetch,
): Promise<Access> {
  const token = authorization?.match(/^Bearer\s+(\S+)$/i)?.[1];
  const payload = token ? claims(token) : null;
  if (!token || payload?.role !== "authenticated" || usedPassword(payload.amr)) return SIGN_IN;
  if (!env.supabaseUrl || !env.anonKey) return UNAVAILABLE;

  let user: { email?: unknown; email_confirmed_at?: unknown; is_anonymous?: unknown };
  try {
    const res = await fetchImpl(`${env.supabaseUrl}/auth/v1/user`, {
      headers: { apikey: env.anonKey, Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(5000),
    });
    if (res.status === 401 || res.status === 403) return SIGN_IN;
    if (!res.ok) return UNAVAILABLE;
    user = await res.json();
  } catch {
    return UNAVAILABLE;
  }
  if (typeof user?.email !== "string" || !user.email_confirmed_at || user.is_anonymous) return SIGN_IN;

  const members = memberList(env.memberEmails);
  if (members.size === 0) {
    console.error("claude-proxy: KDP_MEMBER_EMAILS is not set, so nobody can use the tool");
    return { ok: false, status: 503, error: "Member access is not set up yet." };
  }
  if (!members.has(user.email.toLowerCase())) {
    return { ok: false, status: 403, error: "This email is not on the member list." };
  }
  return { ok: true, status: 200, error: "" };
}
