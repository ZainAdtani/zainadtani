-- Rate limit store for the public chat functions (zain-chat, claude-proxy).
-- The old limit lived in each function's memory and keyed on an IP header.
-- A visitor can fake that header (a forged CF-Connecting-IP becomes the
-- X-Forwarded-For first entry too), so every request got a fresh limit.
-- This table keeps one shared count in the database with two layers:
--   * per address: best effort, slows down honest heavy users.
--   * whole function: no header can dodge it, so it caps spend for sure.
-- Only the service role (the edge functions) can touch any of it.

CREATE TABLE IF NOT EXISTS public.edge_rate_hits (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  bucket text NOT NULL,
  key_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS edge_rate_hits_bucket_key_idx
  ON public.edge_rate_hits (bucket, key_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS edge_rate_hits_bucket_idx
  ON public.edge_rate_hits (bucket, created_at DESC);

ALTER TABLE public.edge_rate_hits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.edge_rate_hits FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.edge_rate_take(
  p_bucket text,
  p_key_hash text,
  p_per_key integer,
  p_global integer,
  p_window_seconds integer
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  since timestamptz;
BEGIN
  IF p_bucket IS NULL OR p_key_hash IS NULL
     OR length(p_bucket) > 40 OR length(p_key_hash) > 128
     OR p_per_key < 1 OR p_global < 1
     OR p_window_seconds < 1 OR p_window_seconds > 86400 THEN
    RAISE EXCEPTION 'edge_rate_take: bad input' USING ERRCODE = '22023';
  END IF;

  since := now() - make_interval(secs => p_window_seconds);

  -- One caller at a time per function, so two requests can't both take the last slot.
  PERFORM pg_advisory_xact_lock(hashtext('edge_rate_take:' || p_bucket));

  DELETE FROM public.edge_rate_hits
  WHERE bucket = p_bucket AND created_at < now() - interval '1 day';

  IF (SELECT count(*) FROM public.edge_rate_hits
      WHERE bucket = p_bucket AND created_at > since) >= p_global THEN
    RETURN false;
  END IF;

  IF (SELECT count(*) FROM public.edge_rate_hits
      WHERE bucket = p_bucket AND key_hash = p_key_hash AND created_at > since) >= p_per_key THEN
    RETURN false;
  END IF;

  INSERT INTO public.edge_rate_hits (bucket, key_hash) VALUES (p_bucket, p_key_hash);
  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.edge_rate_take(text, text, integer, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.edge_rate_take(text, text, integer, integer, integer) TO service_role;

NOTIFY pgrst, 'reload schema';
