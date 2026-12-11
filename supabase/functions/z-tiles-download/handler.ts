import { corsHeaders, json, rateLimitKey } from "../_shared/guard.ts";
import { takeRateSlot } from "../_shared/db-rate-limit.ts";

/** Per address 30, whole function 120, every 10 minutes. Counted in the database. */
const RATE = { bucket: "z-tiles-download", perKey: 30, global: 120, windowSeconds: 600 };

const PAYMENT_LINK = "plink_1UkZegFC6UeWpZav1vEMU2ER";
const PRODUCT = "prod_Vm7uE4eMFL3Whq";
const CHECKOUT_SESSION_ID = /^cs_live_[A-Za-z0-9_]{16,200}$/;
const FAMILY_COUPON = "dlVbq2ti";
const FAMILY_PROMOTION_CODE = "promo_1Ul99MFC6UeWpZavjNHPoUfq";
const FILE_NAME = "Z-Tiles-1.2.0.dmg";
const SIGN_PATH = "/object/sign/z-tiles-downloads/" + FILE_NAME;
const DOWNLOAD_SECONDS = 3600;

type CheckoutSession = {
  id?: string;
  object?: string;
  livemode?: boolean;
  mode?: string;
  status?: string;
  payment_status?: string;
  payment_link?: string;
  amount_total?: number;
  amount_subtotal?: number;
  currency?: string;
  total_details?: { amount_discount?: number };
  discounts?: { coupon?: string | { id?: string } | null; promotion_code?: string | { id?: string } | null }[];
  line_items?: {
    has_more?: boolean;
    data?: { quantity?: number; price?: { product?: string; unit_amount?: number; currency?: string } }[];
  };
};

type DownloadEnvironment = {
  stripeKey?: string;
  supabaseUrl?: string;
  serviceRoleKey?: string;
};

function discountId(value: string | { id?: string } | null | undefined): string | undefined {
  return typeof value === "string" ? value : value?.id;
}

// The only free path: the FAMILY code took the full $1.00 off. A real FAMILY checkout from
// the payment link stores it as { coupon: null, promotion_code: "promo_1Ul99M..." }, so the
// one discount must be the FAMILY promotion code or the FAMILY coupon. Stripe may mark a $0
// checkout "paid" or "no_payment_required", so this path accepts either. Any other coupon or
// code, a second discount, or a partial discount is rejected.
function isFamilyCodeOrder(session: CheckoutSession): boolean {
  const discounts = session.discounts;
  if (!Array.isArray(discounts) || discounts.length !== 1) return false;
  const couponId = discountId(discounts[0]?.coupon);
  const promotionCodeId = discountId(discounts[0]?.promotion_code);
  const isFamilyDiscount = promotionCodeId === FAMILY_PROMOTION_CODE ||
    (couponId === FAMILY_COUPON && promotionCodeId === undefined);

  return isFamilyDiscount &&
    (session.payment_status === "paid" || session.payment_status === "no_payment_required") &&
    session.amount_subtotal === 100 &&
    session.amount_total === 0 &&
    session.total_details?.amount_discount === 100;
}

function isPaidOrder(session: CheckoutSession, sessionId: string): boolean {
  const items = session?.line_items;
  if (!Array.isArray(items?.data) || items.data.length !== 1 || items.has_more !== false) return false;
  const [item] = items.data;
  const fullPriceOrder = session.payment_status === "paid" && session.amount_total === 100;

  return session.id === sessionId &&
    session.object === "checkout.session" &&
    session.livemode === true &&
    session.mode === "payment" &&
    session.status === "complete" &&
    session.payment_link === PAYMENT_LINK &&
    (fullPriceOrder || isFamilyCodeOrder(session)) &&
    session.currency === "usd" &&
    item?.quantity === 1 &&
    item.price?.product === PRODUCT &&
    item.price.unit_amount === 100 &&
    item.price.currency === "usd";
}

async function digest(value: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

// A create-only private object records the first browser and deadline. Even simultaneous
// requests go through Storage's unique bucket/path check. A retry never resets the clock.
async function remainingDownloadSeconds(base: string, key: string, sessionId: string, browserId: string) {
  const path = "/z-tiles-downloads/redemptions/" + await digest(sessionId) + ".json";
  const headers = { Authorization: "Bearer " + key, apikey: key };
  const owner = await digest(browserId);
  let claim = { owner, expiresAt: Date.now() + DOWNLOAD_SECONDS * 1000 };
  const created = await fetch(base + "/object" + path, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json", "x-upsert": "false" },
    body: JSON.stringify(claim),
    redirect: "error",
    signal: AbortSignal.timeout(8000),
  });
  if (!created.ok) {
    // Storage versions return 400 or 409 for an existing object. Read the winning
    // record in either case. Only a record that already exists can authorize a retry.
    if (created.status !== 400 && created.status !== 409) throw new Error("Cannot record download");
    const existing = await fetch(base + "/object/authenticated" + path, {
      headers, redirect: "error", signal: AbortSignal.timeout(8000),
    });
    if (!existing.ok) throw new Error("Cannot read download record");
    claim = await existing.json();
  }
  if (claim?.owner !== owner || !Number.isSafeInteger(claim.expiresAt)) return 0;
  return Math.min(DOWNLOAD_SECONDS, Math.floor((claim.expiresAt - Date.now()) / 1000));
}

export async function handleDownload(req: Request, env: DownloadEnvironment): Promise<Response> {
  const headers = { ...corsHeaders(req), "Cache-Control": "no-store" };
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  const unavailable = (status: number) => json({ error: "Download unavailable" }, status, headers);
  if (req.method !== "POST") return unavailable(405);
  if (!(await takeRateSlot(rateLimitKey(req), RATE, env))) return unavailable(429);

  const body = await req.json().catch(() => null);
  const sessionId = body?.sessionId;
  if (typeof sessionId !== "string" || !CHECKOUT_SESSION_ID.test(sessionId)) return unavailable(400);
  const browserId = body?.browserId;
  if (typeof browserId !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(browserId)) return unavailable(400);

  const { stripeKey, supabaseUrl, serviceRoleKey } = env;
  if (!stripeKey || !supabaseUrl || !serviceRoleKey) {
    console.error("Z Tiles download is missing required server credentials.");
    return unavailable(503);
  }

  try {
    // Read the checkout and its items in one request using Checkout Sessions read access.
    const stripeUrl = new URL("https://api.stripe.com/v1/checkout/sessions/" + sessionId);
    stripeUrl.searchParams.append("expand[]", "line_items");
    const stripeResponse = await fetch(stripeUrl, {
      headers: { Authorization: "Bearer " + stripeKey },
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    if (stripeResponse.status === 404) return unavailable(403);
    if (!stripeResponse.ok) {
      console.error("Z Tiles Stripe checkout lookup failed.", stripeResponse.status);
      return unavailable(502);
    }
    if (!isPaidOrder(await stripeResponse.json(), sessionId)) return unavailable(403);

    const storageBase = supabaseUrl.replace(/\/$/, "") + "/storage/v1";
    const expiresIn = await remainingDownloadSeconds(storageBase, serviceRoleKey, sessionId, browserId);
    if (expiresIn < 1) return unavailable(403);
    const signingResponse = await fetch(storageBase + SIGN_PATH, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + serviceRoleKey,
        apikey: serviceRoleKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ expiresIn }),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    if (!signingResponse.ok) {
      console.error("Z Tiles private file signing failed.", signingResponse.status);
      return unavailable(502);
    }

    const { signedURL } = await signingResponse.json();
    if (typeof signedURL !== "string" || !signedURL.startsWith(SIGN_PATH + "?")) return unavailable(502);
    const downloadUrl = new URL(storageBase + signedURL);
    if (!downloadUrl.searchParams.get("token")) return unavailable(502);
    downloadUrl.searchParams.set("download", FILE_NAME);

    return json({ downloadUrl: downloadUrl.href }, 200, headers);
  } catch {
    console.error("Z Tiles download verification could not finish.");
    return unavailable(502);
  }
}
