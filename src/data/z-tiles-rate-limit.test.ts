import { test } from "node:test";
import assert from "node:assert/strict";
import { allowRequest, rateLimitKey } from "../../supabase/functions/_shared/guard.ts";
import { handleDownload } from "../../supabase/functions/z-tiles-download/handler.ts";

// Kept in its own file so these requests get their own in-memory rate limit counts.
const env = { stripeKey: "test-double", supabaseUrl: "https://storage.example", serviceRoleKey: "storage-test-double" };

function request(headers: Record<string, string>, i: number) {
  return new Request("https://functions.example/z-tiles-download", {
    method: "POST",
    headers: { Origin: "https://zainadtani.com", ...headers },
    body: JSON.stringify({
      sessionId: "cs_live_madeUpSessionForRateLimit" + String(i).padStart(4, "0"),
      browserId: "fe421294-9e21-4b81-b48d-0a907a1e3a81",
    }),
  });
}

async function statuses(headersFor: (i: number) => Record<string, string>, count = 33) {
  const out: number[] = [];
  for (let i = 1; i <= count; i++) out.push((await handleDownload(request(headersFor(i), i), env)).status);
  return out;
}

test("honest traffic keeps a per-address key", () => {
  const req = (h: Record<string, string>) => new Request("https://x.example", { headers: h });
  assert.equal(rateLimitKey(req({ "x-forwarded-for": "198.51.100.9", "cf-connecting-ip": "198.51.100.9" })), "198.51.100.9");
  assert.equal(rateLimitKey(req({ "x-forwarded-for": "198.51.100.9, 10.0.0.1" })), "198.51.100.9");
  assert.equal(rateLimitKey(req({ "cf-connecting-ip": "198.51.100.9" })), "198.51.100.9");
  assert.equal(rateLimitKey(req({ "x-forwarded-for": "198.51.100.9", "cf-connecting-ip": "203.0.113.4" })), "mismatched-address");
});

test("33 tries with rotating fake CF-Connecting-IP values are blocked after 30, like honest traffic", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 404 }));
  // Mirrors the live attack: a fixed real address in X-Forwarded-For would be 203.0.113.50, but the
  // platform hands the function a different first entry each time and the client's own CF value.
  const spoofed = await statuses((i) => ({
    "x-forwarded-for": `192.0.2.${i}, 10.0.0.1`,
    "cf-connecting-ip": `198.51.100.${i}`,
  }));
  assert.deepEqual(spoofed, [...Array(30).fill(403), 429, 429, 429]);

  const sameFakeValue = await statuses((i) => ({ "x-forwarded-for": `192.0.2.${100 + i}`, "cf-connecting-ip": "198.51.100.77" }), 3);
  assert.deepEqual(sameFakeValue, [429, 429, 429]);
});

test("honest traffic is blocked after 30 and one honest address does not block another", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 404 }));
  const honest = { "x-forwarded-for": "203.0.113.50", "cf-connecting-ip": "203.0.113.50" };
  assert.deepEqual(await statuses(() => honest), [...Array(30).fill(403), 429, 429, 429]);
  assert.equal((await handleDownload(request({ "x-forwarded-for": "203.0.113.51", "cf-connecting-ip": "203.0.113.51" }, 99), env)).status, 403);
  assert.equal(allowRequest("unrelated-key-for-sanity", 30), true);
});
