import { test } from "node:test";
import assert from "node:assert/strict";
import { checkMember, memberList } from "../../supabase/functions/claude-proxy/access.ts";

const jwt = (payload: object) => `x.${Buffer.from(JSON.stringify(payload)).toString("base64url")}.sig`;
const anonKey = jwt({ role: "anon" });
const memberToken = jwt({ role: "authenticated", amr: [{ method: "otp" }] });
const member = { email: "Member@Example.com", email_confirmed_at: "2026-01-01T00:00:00Z" };

let handler: (req: Request) => Promise<Response>;
let aiCalls = 0;
let authUser: object | null = member;
const memberEmails = "member@example.com";

// Loads the real function with the sign-in server, rate store and AI replaced by stand-ins.
async function load() {
  if (handler) return;
  (globalThis as { Deno?: unknown }).Deno = {
    serve: (h: typeof handler) => { handler = h; },
    env: {
      get: (name: string) =>
        ({ SUPABASE_URL: "http://stub", SUPABASE_ANON_KEY: anonKey, SUPABASE_SERVICE_ROLE_KEY: "service", ANTHROPIC_API_KEY: "stub", KDP_MEMBER_EMAILS: memberEmails })[name],
    },
  };
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = String(input);
    if (url.endsWith("/auth/v1/user")) return authUser ? Response.json(authUser) : new Response("", { status: 401 });
    if (url.includes("edge_rate_take")) return Response.json(true);
    if (url.startsWith("https://api.anthropic.com/")) {
      aiCalls++;
      return Response.json({ content: [{ type: "text", text: "{}" }] });
    }
    throw new Error("unexpected call " + url);
  }) as typeof fetch;
  // A computed path keeps the Deno function out of the website's type check.
  await import(new URL("../../supabase/functions/claude-proxy/index.ts", import.meta.url).href);
}

const generate = { model: "claude-sonnet-5-5", max_tokens: 4000, messages: [{ role: "user", content: "a book idea" }] };

async function send(token: string | null, body: object = generate) {
  await load();
  aiCalls = 0;
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (token) headers.authorization = `Bearer ${token}`;
  const res = await handler(new Request("http://localhost/claude-proxy", { method: "POST", headers, body: JSON.stringify(body) }));
  return { status: res.status, body: await res.json(), aiCalls };
}

test("signed-out requests are refused before the AI call", async () => {
  authUser = member;
  for (const token of [null, anonKey, "sb_publishable_abc", "not.a.token"]) {
    const res = await send(token);
    assert.deepEqual(res, { status: 401, body: { error: "Please sign in to use this tool." }, aiCalls: 0 }, String(token));
  }
});

test("a made-up or expired session is refused before the AI call", async () => {
  authUser = null;
  const res = await send(memberToken);
  assert.equal(res.status, 401);
  assert.equal(res.aiCalls, 0);
});

test("signed in but not on the member list is refused before the AI call", async () => {
  authUser = { ...member, email: "stranger@example.com" };
  const res = await send(memberToken);
  assert.equal(res.status, 403);
  assert.equal(res.aiCalls, 0);
});

test("unconfirmed emails and password sessions are refused", async () => {
  authUser = { email: member.email };
  assert.equal((await send(memberToken)).status, 401);
  authUser = member;
  const res = await send(jwt({ role: "authenticated", amr: [{ method: "password" }] }));
  assert.equal(res.status, 401);
  assert.equal(res.aiCalls, 0);
});

test("a listed member reaches generation, and the sign-in check does not use the AI", async () => {
  authUser = member;
  assert.deepEqual(await send(memberToken, { check: true }), { status: 200, body: { member: true }, aiCalls: 0 });
  const res = await send(memberToken);
  assert.equal(res.status, 200);
  assert.equal(res.aiCalls, 1);
});

test("an empty member list closes the tool", async () => {
  const env = { supabaseUrl: "http://stub", anonKey, memberEmails: "" };
  const res = await checkMember(`Bearer ${memberToken}`, env, async () => Response.json(member));
  assert.equal(res.ok, false);
  assert.deepEqual([...memberList(" A@x.com,\nb@y.com; junk ")], ["a@x.com", "b@y.com"]);
});
