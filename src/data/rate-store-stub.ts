// Test helper for edge functions that use the database rate limit.
// Answers the rate store call with "allowed" and passes every other call to the test's own mock,
// so Stripe and storage call counts stay exactly what they were before the limiter moved to the database.
type FetchImpl = (input: string | URL, options?: RequestInit) => Promise<Response>;

const isRateStore = (input: unknown) => String(input).includes("/rest/v1/rpc/edge_rate_take");

export function withRateStore(impl?: FetchImpl): FetchImpl {
  return async (input, options) => {
    if (isRateStore(input)) return new Response("true", { status: 200 });
    if (!impl) throw new Error("Unexpected network call: " + String(input));
    return impl(input, options);
  };
}

/** Calls that reached Stripe or storage, leaving out the rate store. */
export function serviceCalls(mock: { mock: { calls: { arguments: unknown[] }[] } }): number {
  return mock.mock.calls.filter((call) => !isRateStore(call.arguments[0])).length;
}
