import { allowRequest, clientIp, corsHeaders, json } from "../_shared/guard.ts";

const PAYMENT_LINK = "plink_1UkZegFC6UeWpZav1vEMU2ER";
const PRODUCT = "prod_Vm7uE4eMFL3Whq";
const CHECKOUT_SESSION_ID = /^cs_live_[A-Za-z0-9_]{16,200}$/;
const FILE_NAME = "Z-Tiles-1.0.zip";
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

function isPaidOrder(session: CheckoutSession, sessionId: string): boolean {
  const items = session?.line_items;
  if (!Array.isArray(items?.data) || items.data.length !== 1 || items.has_more !== false) return false;
  const [item] = items.data;

  return session.id === sessionId &&
    session.object === "checkout.session" &&
    session.livemode === true &&
    session.mode === "payment" &&
    session.status === "complete" &&
    session.payment_status === "paid" &&
    session.payment_link === PAYMENT_LINK &&
    typeof session.amount_total === "number" &&
    session.amount_total > 0 &&
    item?.quantity === 1 &&
    item.price?.product === PRODUCT &&
    item.price.unit_amount === 100 &&
    item.price.currency === "usd";
}

export async function handleDownload(req: Request, env: DownloadEnvironment): Promise<Response> {
  const headers = { ...corsHeaders(req), "Cache-Control": "no-store" };
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  const unavailable = (status: number) => json({ error: "Download unavailable" }, status, headers);
  if (req.method !== "POST") return unavailable(405);
  if (!allowRequest(clientIp(req), 30)) return unavailable(429);

  const body = await req.json().catch(() => null);
  const sessionId = body?.sessionId;
  if (typeof sessionId !== "string" || !CHECKOUT_SESSION_ID.test(sessionId)) return unavailable(400);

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
    const signingResponse = await fetch(storageBase + SIGN_PATH, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + serviceRoleKey,
        apikey: serviceRoleKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ expiresIn: DOWNLOAD_SECONDS }),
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
