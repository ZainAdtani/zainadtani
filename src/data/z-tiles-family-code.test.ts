import { test } from "node:test";
import assert from "node:assert/strict";
import { handleDownload } from "../../supabase/functions/z-tiles-download/handler.ts";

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

const familyFree = {
  ...paid,
  payment_status: "no_payment_required",
  amount_subtotal: 100,
  amount_total: 0,
  total_details: { amount_discount: 100 },
  discounts: [{ coupon: "dlVbq2ti", promotion_code: "promo_fake_family_code" }],
};

test("a $0 checkout made free by the FAMILY coupon receives a download URL", async (t) => {
  const variants = [
    familyFree,
    { ...familyFree, payment_status: "paid" },
    { ...familyFree, discounts: [{ coupon: { id: "dlVbq2ti" } }] },
  ];
  for (const session of variants) {
    t.mock.method(globalThis, "fetch", async (input: string | URL) => {
      const url = new URL(input);
      if (url.host === "api.stripe.com") return Response.json(session);
      if (url.pathname.includes("/redemptions/")) return Response.json({});
      return Response.json({ signedURL: "/object/sign/z-tiles-downloads/Z-Tiles-1.1.0.dmg?token=family-test" });
    });
    const response = await handleDownload(downloadRequest(sessionId), env);
    assert.equal(response.status, 200, JSON.stringify(session));
    assert.match((await response.json()).downloadUrl, /Z-Tiles-1\.1\.0\.dmg\?token=family-test&download=Z-Tiles-1\.1\.0\.dmg$/);
    t.mock.restoreAll();
  }
});

test("a $0 or discounted checkout without the full FAMILY coupon discount never reaches storage", async (t) => {
  const cases = [
    { discounts: [] },
    { discounts: [{ coupon: "other_coupon" }] },
    { discounts: [{ coupon: "dlVbq2ti" }, { coupon: "dlVbq2ti" }] },
    { amount_total: 50, total_details: { amount_discount: 50 } },
    { amount_total: 50, total_details: { amount_discount: 50 }, payment_status: "paid" },
    { total_details: { amount_discount: 99 } },
    { total_details: undefined },
    { amount_subtotal: 0, total_details: { amount_discount: 0 } },
    { payment_status: "unpaid" },
    { status: "open" },
    { livemode: false },
    { payment_link: "plink_other" },
    { currency: "eur" },
    { line_items: { has_more: false, data: [{ quantity: 1, price: { ...price, product: "prod_other" } }] } },
  ];

  for (const changes of cases) {
    const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({ ...familyFree, ...changes }));
    const response = await handleDownload(downloadRequest(sessionId), env);
    assert.equal(response.status, 403, JSON.stringify(changes));
    assert.equal(fetchMock.mock.callCount(), 1);
    fetchMock.mock.restore();
  }
});

test("a full-price checkout with a partial coupon is still rejected", async (t) => {
  const partial = { ...paid, amount_total: 50, total_details: { amount_discount: 50 }, discounts: [{ coupon: "dlVbq2ti" }] };
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json(partial));
  assert.equal((await handleDownload(downloadRequest(sessionId), env)).status, 403);
  assert.equal(fetchMock.mock.callCount(), 1);
});
