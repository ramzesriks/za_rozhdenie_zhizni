-- Rate limiting + IP capture for public contact form submissions

-- Create trigger function to capture requester IP and apply basic rate limiting
CREATE OR REPLACE FUNCTION public.contact_messages_set_ip_and_rate_limit()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  headers_json jsonb;
  ip_text text;
  recent_count integer;
BEGIN
  -- Extract IP from PostgREST request headers (best-effort)
  BEGIN
    headers_json := COALESCE(NULLIF(current_setting('request.headers', true), ''), '{}')::jsonb;
  EXCEPTION WHEN OTHERS THEN
    headers_json := '{}'::jsonb;
  END;

  ip_text := NULLIF(btrim(headers_json ->> 'x-forwarded-for'), '');
  IF ip_text IS NULL THEN
    ip_text := NULLIF(btrim(headers_json ->> 'x-real-ip'), '');
  END IF;

  -- If multiple IPs are present (comma-separated), take the first one
  IF ip_text IS NOT NULL AND position(',' in ip_text) > 0 THEN
    ip_text := btrim(split_part(ip_text, ',', 1));
  END IF;

  IF ip_text IS NOT NULL AND ip_text <> '' THEN
    NEW.ip_address := ip_text;

    -- Basic rate limiting: max 5 messages per IP per hour
    SELECT count(*) INTO recent_count
    FROM public.contact_messages
    WHERE ip_address = ip_text
      AND created_at > now() - interval '1 hour';

    IF recent_count >= 5 THEN
      RAISE EXCEPTION 'Too many contact form submissions from this IP. Please try again later.'
        USING ERRCODE = 'P0001';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

-- (Re)create trigger
DROP TRIGGER IF EXISTS trg_contact_messages_ip_rate_limit ON public.contact_messages;
CREATE TRIGGER trg_contact_messages_ip_rate_limit
BEFORE INSERT ON public.contact_messages
FOR EACH ROW
EXECUTE FUNCTION public.contact_messages_set_ip_and_rate_limit();

-- Helpful index for the rate limit query
CREATE INDEX IF NOT EXISTS idx_contact_messages_ip_created_at
  ON public.contact_messages (ip_address, created_at DESC);


-- Allow authenticated users to read their own roles (fixes scanner warning)
DROP POLICY IF EXISTS "users_select_own_role" ON public.user_roles;
CREATE POLICY "users_select_own_role"
ON public.user_roles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);
