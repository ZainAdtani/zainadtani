import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { handleDownload } from "../../supabase/functions/z-tiles-download/handler.ts";
import { serviceCalls, withRateStore } from "./rate-store-stub.ts";

const sessionId = "cs_live_fake_session_for_testing";
const firstBrowser = "fe421294-9e21-4b81-b48d-0a907a1e3a81";
const env = {
  stripeKey: "test-double",
  supabaseUrl: "https://storage.example",
  serviceRoleKey: "storage-test-double",
};
const price = { product: "prod_Vm7uE4eMFL3Whq", unit_amount: 100, currency: "usd" };
const paid = {
  id: sessionId,
  object: "checkout.session",
  livemode: true,
  mode: "payment",
  status: "complete",
  payment_status: "paid",
  amount_total: 100,
  currency: "usd",
  payment_link: "plink_1UkZegFC6UeWpZav1vEMU2ER",
  line_items: { has_more: false, data: [{ quantity: 1, price }] },
};

function downloadRequest(id?: string, browserId = firstBrowser) {
  return new Request("https://functions.example/z-tiles-download", {
    method: "POST",
    headers: { Origin: "https://zainadtani.com" },
    body: JSON.stringify({ sessionId: id, browserId }),
  });
}

test("a verified paid Z Tiles checkout receives a one-hour private attachment URL", async (t) => {
  const start = Date.now();
  t.mock.method(Date, "now", () => start);
  const signPath = "/object/sign/z-tiles-downloads/Z-Tiles-1.2.0.dmg";
  const fetchMock = t.mock.method(globalThis, "fetch", withRateStore(async (input: string | URL, options?: RequestInit) => {
    const url = new URL(input);
    const headers = new Headers(options?.headers);
    if (url.host === "api.stripe.com") {
      assert.equal(url.pathname, "/v1/checkout/sessions/" + sessionId);
      assert.equal(url.searchParams.get("expand[]"), "line_items");
      assert.equal(headers.get("Authorization"), "Bearer " + env.stripeKey);
      return Response.json(paid);
    }

    assert.equal(headers.get("Authorization"), "Bearer " + env.serviceRoleKey);
    assert.equal(options?.method, "POST");
    if (url.pathname.includes("/redemptions/")) {
      assert.match(url.pathname, /^\/storage\/v1\/object\/z-tiles-downloads\/redemptions\/[a-f0-9]{64}\.json$/);
      assert.equal(headers.get("x-upsert"), "false");
      const record = JSON.parse(String(options?.body));
      assert.match(record.owner, /^[a-f0-9]{64}$/);
      assert.equal(record.expiresAt, start + 3_600_000);
      return Response.json({});
    }
    assert.equal(url.href, env.supabaseUrl + "/storage/v1" + signPath);
    assert.deepEqual(JSON.parse(String(options?.body)), { expiresIn: 3600 });
    return Response.json({ signedURL: signPath + "?token=fake-storage-token" });
  }));

  const response = await handleDownload(downloadRequest(sessionId), env);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Cache-Control"), "no-store");
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), "https://zainadtani.com");
  assert.deepEqual(await response.json(), {
    downloadUrl: env.supabaseUrl + "/storage/v1" + signPath + "?token=fake-storage-token&download=Z-Tiles-1.2.0.dmg",
  });
  assert.equal(serviceCalls(fetchMock), 3);
});

test("one browser can retry until the original deadline, including after a competing first request", async (t) => {
  const secondBrowser = "806d26cc-4755-4ad3-9dcb-57bc6d9079e5";
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  let stored: string | undefined;
  const lifetimes: number[] = [];
  t.mock.method(globalThis, "fetch", withRateStore(async (input: string | URL, options?: RequestInit) => {
    const url = new URL(input);
    if (url.hostname === "api.stripe.com") return Response.json(paid);
    if (url.pathname.startsWith("/storage/v1/object/authenticated/")) return new Response(stored);
    if (url.pathname.includes("/redemptions/")) {
      assert.equal(new Headers(options?.headers).get("x-upsert"), "false");
      if (stored) return new Response(null, { status: 409 });
      stored = String(options?.body);
      return Response.json({});
    }
    assert.match(url.pathname, /\/object\/sign\//);
    lifetimes.push(JSON.parse(String(options?.body)).expiresIn);
    return Response.json({ signedURL: "/object/sign/z-tiles-downloads/Z-Tiles-1.2.0.dmg?token=test-only" });
  }));
  const browsers = [firstBrowser, secondBrowser];
  const responses = await Promise.all(browsers.map((id) => handleDownload(downloadRequest(sessionId, id), env)));
  assert.deepEqual(responses.map((response) => response.status).sort(), [200, 403]);
  const winner = browsers[responses.findIndex((response) => response.ok)];
  now += 3_000_000;
  assert.equal((await handleDownload(downloadRequest(sessionId, winner), env)).status, 200);
  now += 600_000;
  assert.equal((await handleDownload(downloadRequest(sessionId, winner), env)).status, 403);
  assert.deepEqual(lifetimes, [3600, 600]);
});

test("missing, test mode and malformed session IDs do not call Stripe or storage", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", withRateStore());
  for (const id of [undefined, "cs_test_fake_session_for_testing", "cs_live_invalid/stripe-path"]) {
    const response = await handleDownload(downloadRequest(id), env);
    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), { error: "Download unavailable" });
  }
  assert.equal(serviceCalls(fetchMock), 0);
});

test("an unrelated or unpaid checkout never reaches storage", async (t) => {
  const cases = [
    { status: "open" },
    { payment_status: "unpaid" },
    { amount_total: 1 },
    { amount_total: 101 },
    { currency: "eur" },
    { payment_status: "no_payment_required", amount_total: 0 },
    { payment_link: "plink_other" },
    { livemode: false },
    { mode: "subscription" },
    { id: "cs_live_other_session_for_testing" },
    { line_items: { ...paid.line_items, has_more: true } },
    { line_items: { has_more: false, data: [{ quantity: 1, price: { ...price, product: "prod_other" } }] } },
    { line_items: { has_more: false, data: [{ quantity: 1, price: { ...price, unit_amount: 99 } }] } },
  ];

  for (const changes of cases) {
    const fetchMock = t.mock.method(globalThis, "fetch", withRateStore(async () => Response.json({ ...paid, ...changes })));
    const response = await handleDownload(downloadRequest(sessionId), env);
    assert.equal(response.status, 403, JSON.stringify(changes));
    assert.deepEqual(await response.json(), { error: "Download unavailable" });
    assert.equal(serviceCalls(fetchMock), 1);
    fetchMock.mock.restore();
  }
});

test("a missing Stripe key fails closed before calling either service", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", withRateStore());
  t.mock.method(console, "error", () => {});
  const response = await handleDownload(downloadRequest(sessionId), { ...env, stripeKey: undefined });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: "Download unavailable" });
  assert.equal(serviceCalls(fetchMock), 0);
});

test("the former ZIP is no longer published with the site", () => {
  assert.equal(existsSync(new URL("../../public/downloads/Z-Tiles-1.0.zip", import.meta.url)), false);
});
