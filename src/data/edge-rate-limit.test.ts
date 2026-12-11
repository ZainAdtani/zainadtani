import { test } from "node:test";
import assert from "node:assert/strict";
import { takeRateSlot } from "../../supabase/functions/_shared/db-rate-limit.ts";

const env = { supabaseUrl: "https://db.example", serviceRoleKey: "service-test-double" };

test("uses the database answer and sends only a hashed key", async () => {
  const sent: string[] = [];
  const fake = async (_url: string, init: RequestInit) => {
    sent.push(String(init.body));
    return new Response(sent.length <= 2 ? "true" : "false", { status: 200 });
  };
  const rule = { bucket: "t-db", perKey: 2, global: 10, windowSeconds: 600 };
  const out = [];
  for (let i = 0; i < 3; i++) out.push(await takeRateSlot("203.0.113.7", rule, env, fake));
  assert.deepEqual(out, [true, true, false]);
  assert.ok(!sent[0].includes("203.0.113.7"), "raw address never leaves the function");
  assert.match(JSON.parse(sent[0]).p_key_hash, /^[a-f0-9]{64}$/);
});

test("database down: fallback still fires on rotating fake addresses", async () => {
  const down = async () => { throw new Error("offline"); };
  const rule = { bucket: "t-down", perKey: 30, global: 120, windowSeconds: 600 };
  let allowed = 0;
  for (let i = 0; i < 150; i++) if (await takeRateSlot(`198.51.100.${i}`, rule, env, down)) allowed++;
  assert.equal(allowed, 120);
});

test("database error status falls back instead of failing open forever", async () => {
  const broken = async () => new Response("nope", { status: 500 });
  const rule = { bucket: "t-500", perKey: 3, global: 100, windowSeconds: 600 };
  const out = [];
  for (let i = 0; i < 4; i++) out.push(await takeRateSlot("same", rule, env, broken));
  assert.deepEqual(out, [true, true, true, false]);
});
