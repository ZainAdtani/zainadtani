import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { handleDownload } from "../../supabase/functions/z-tiles-download/handler.ts";

const sessionId = "cs_live_fake_session_for_testing";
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
  payment_link: "plink_1UkZegFC6UeWpZav1vEMU2ER",
  line_items: { has_more: false, data: [{ quantity: 1, price }] },
};

function downloadRequest(id?: string) {
  return new Request("https://functions.example/z-tiles-download", {
    method: "POST",
    headers: { Origin: "https://zainadtani.com" },
    body: JSON.stringify({ sessionId: id }),
  });
}

test("a verified paid Z Tiles checkout receives a one-hour private attachment URL", async (t) => {
  const signPath = "/object/sign/z-tiles-downloads/Z-Tiles-1.0.zip";
  const fetchMock = t.mock.method(globalThis, "fetch", async (input: string | URL, options?: RequestInit) => {
    const url = new URL(input);
    const headers = new Headers(options?.headers);
    if (url.host === "api.stripe.com") {
      assert.equal(url.pathname, "/v1/checkout/sessions/" + sessionId);
      assert.equal(url.searchParams.get("expand[]"), "line_items");
      assert.equal(headers.get("Authorization"), "Bearer " + env.stripeKey);
      return Response.json(paid);
    }

    assert.equal(url.href, env.supabaseUrl + "/storage/v1" + signPath);
    assert.equal(options?.method, "POST");
    assert.equal(headers.get("Authorization"), "Bearer " + env.serviceRoleKey);
    assert.deepEqual(JSON.parse(String(options?.body)), { expiresIn: 3600 });
    return Response.json({ signedURL: signPath + "?token=fake-storage-token" });
  });

  const response = await handleDownload(downloadRequest(sessionId), env);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Cache-Control"), "no-store");
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), "https://zainadtani.com");
  assert.deepEqual(await response.json(), {
    downloadUrl: env.supabaseUrl + "/storage/v1" + signPath + "?token=fake-storage-token&download=Z-Tiles-1.0.zip",
  });
  assert.equal(fetchMock.mock.callCount(), 2);
});

test("missing, test mode and malformed session IDs do not call Stripe or storage", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch");
  for (const id of [undefined, "cs_test_fake_session_for_testing", "cs_live_invalid/stripe-path"]) {
    const response = await handleDownload(downloadRequest(id), env);
    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), { error: "Download unavailable" });
  }
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("an unrelated or unpaid checkout never reaches storage", async (t) => {
  const cases = [
    { status: "open" },
    { payment_status: "unpaid" },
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
    const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({ ...paid, ...changes }));
    const response = await handleDownload(downloadRequest(sessionId), env);
    assert.equal(response.status, 403, JSON.stringify(changes));
    assert.deepEqual(await response.json(), { error: "Download unavailable" });
    assert.equal(fetchMock.mock.callCount(), 1);
    fetchMock.mock.restore();
  }
});

test("a missing Stripe key fails closed before calling either service", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch");
  t.mock.method(console, "error", () => {});
  const response = await handleDownload(downloadRequest(sessionId), { ...env, stripeKey: undefined });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: "Download unavailable" });
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("the former ZIP is no longer published with the site", () => {
  assert.equal(existsSync(new URL("../../public/downloads/Z-Tiles-1.0.zip", import.meta.url)), false);
});
