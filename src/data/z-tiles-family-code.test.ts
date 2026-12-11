import { test } from "node:test";
import assert from "node:assert/strict";
import { handleDownload } from "../../supabase/functions/z-tiles-download/handler.ts";
import { serviceCalls, withRateStore } from "./rate-store-stub.ts";

// Kept in its own file so these requests get their own per-IP rate limit window.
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
  currency: "usd",
  payment_link: "plink_1UkZegFC6UeWpZav1vEMU2ER",
  line_items: { has_more: false, data: [{ quantity: 1, price }] },
};

function downloadRequest(id: string) {
  return new Request("https://functions.example/z-tiles-download", {
    method: "POST",
    headers: { Origin: "https://zainadtani.com" },
    body: JSON.stringify({ sessionId: id, browserId: "fe421294-9e21-4b81-b48d-0a907a1e3a81" }),
  });
}

// Copied from the real FAMILY checkout (cs_live_b0Svq..., Dec 10 2026): Stripe stores a code
// typed on the payment link as a promotion code and leaves the coupon field empty.
const FAMILY_PROMO = "promo_1Ul99MFC6UeWpZavjNHPoUfq";
const familyFree = {
  ...paid,
  payment_status: "paid",
  amount_subtotal: 100,
  amount_total: 0,
  total_details: { amount_discount: 100, amount_shipping: 0, amount_tax: 0 },
  discounts: [{ coupon: null, promotion_code: FAMILY_PROMO }],
};

test("a real-shape FAMILY checkout ($0, promotion code, empty coupon) receives a download URL", async (t) => {
  const variants = [
    familyFree,
    { ...familyFree, payment_status: "no_payment_required" },
    { ...familyFree, discounts: [{ coupon: null, promotion_code: { id: FAMILY_PROMO } }] },
    { ...familyFree, discounts: [{ coupon: "dlVbq2ti", promotion_code: null }] },
    { ...familyFree, discounts: [{ coupon: { id: "dlVbq2ti" } }] },
  ];
  for (const session of variants) {
    t.mock.method(globalThis, "fetch", withRateStore(async (input: string | URL) => {
      const url = new URL(input);
      if (url.host === "api.stripe.com") return Response.json(session);
      if (url.pathname.includes("/redemptions/")) return Response.json({});
      return Response.json({ signedURL: "/object/sign/z-tiles-downloads/Z-Tiles-1.2.0.dmg?token=family-test" });
    }));
    const response = await handleDownload(downloadRequest(sessionId), env);
    assert.equal(response.status, 200, JSON.stringify(session.discounts));
    assert.match((await response.json()).downloadUrl, /Z-Tiles-1\.2\.0\.dmg\?token=family-test&download=Z-Tiles-1\.2\.0\.dmg$/);
    t.mock.restoreAll();
  }
});

test("a $0 or discounted checkout without the full FAMILY discount never reaches storage", async (t) => {
  const cases = [
    { discounts: [] },
    { discounts: undefined },
    { discounts: [{ coupon: null, promotion_code: null }] },
    { discounts: [{ coupon: null, promotion_code: "promo_other" }] },
    { discounts: [{ coupon: "other_coupon", promotion_code: null }] },
    { discounts: [{ coupon: "dlVbq2ti", promotion_code: "promo_other" }] },
    { discounts: [{ coupon: null, promotion_code: FAMILY_PROMO }, { coupon: null, promotion_code: FAMILY_PROMO }] },
    { discounts: [{ coupon: "dlVbq2ti" }, { coupon: "dlVbq2ti" }] },
    { amount_total: 50, total_details: { amount_discount: 50 } },
    { amount_total: 50, total_details: { amount_discount: 50 }, payment_status: "no_payment_required" },
    { total_details: { amount_discount: 99 } },
    { total_details: undefined },
    { amount_subtotal: 0, total_details: { amount_discount: 0 } },
    { payment_status: "unpaid" },
    { status: "open" },
    { livemode: false },
    { mode: "subscription" },
    { payment_link: "plink_other" },
    { currency: "eur" },
    { line_items: { has_more: false, data: [{ quantity: 1, price: { ...price, product: "prod_other" } }] } },
    { line_items: { has_more: false, data: [{ quantity: 2, price }] } },
  ];

  for (const changes of cases) {
    const fetchMock = t.mock.method(globalThis, "fetch", withRateStore(async () => Response.json({ ...familyFree, ...changes })));
    const response = await handleDownload(downloadRequest(sessionId), env);
    assert.equal(response.status, 403, JSON.stringify(changes));
    assert.equal(serviceCalls(fetchMock), 1);
    fetchMock.mock.restore();
  }
});

test("a full-price checkout with a partial FAMILY discount is still rejected", async (t) => {
  for (const discount of [{ coupon: null, promotion_code: FAMILY_PROMO }, { coupon: "dlVbq2ti", promotion_code: null }]) {
    const partial = { ...paid, amount_subtotal: 100, amount_total: 50, total_details: { amount_discount: 50 }, discounts: [discount] };
    const fetchMock = t.mock.method(globalThis, "fetch", withRateStore(async () => Response.json(partial)));
    assert.equal((await handleDownload(downloadRequest(sessionId), env)).status, 403);
    assert.equal(serviceCalls(fetchMock), 1);
    fetchMock.mock.restore();
  }
});

test("a test mode FAMILY session ID is rejected before Stripe is called", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", withRateStore());
  assert.equal((await handleDownload(downloadRequest("cs_test_fake_family_session_123"), env)).status, 400);
  assert.equal(serviceCalls(fetchMock), 0);
});
