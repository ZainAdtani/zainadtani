import { handleDownload } from "./handler.ts";

Deno.serve((request) => handleDownload(request, {
  stripeKey: Deno.env.get("STRIPE_SECRET_KEY"),
  supabaseUrl: Deno.env.get("SUPABASE_URL"),
  serviceRoleKey: Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),
}));
