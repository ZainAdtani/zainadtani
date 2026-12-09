-- Leads: the public may only insert rows shaped like the real Owner Stress Test
-- report form. Nothing else is public: no reads, updates, or deletes (see the
-- 20261107 lockdown). The form sends exactly: name, email, lead_type,
-- business_name, message.

-- 1. Column grants: the public can only write the five fields the form sends.
REVOKE INSERT ON public.leads FROM anon, authenticated;
GRANT INSERT (name, email, lead_type, business_name, message) ON public.leads TO anon, authenticated;

-- 2. Row check: replace the open "with check (true)" policy.
DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.leads;
DROP POLICY IF EXISTS "Public can submit the report form" ON public.leads;
CREATE POLICY "Public can submit the report form"
  ON public.leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    lead_type = 'owner-stress-test'
    AND char_length(name) BETWEEN 1 AND 200
    AND char_length(email) BETWEEN 6 AND 200
    AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$'
    AND (business_name IS NULL OR char_length(business_name) <= 200)
    AND message IS NOT NULL AND char_length(message) <= 2000
    AND website_url IS NULL AND goal IS NULL AND improvements IS NULL
    AND business_description IS NULL AND website_goals IS NULL
    AND pages_wanted IS NULL AND style_vibe IS NULL AND example_links IS NULL
  );
