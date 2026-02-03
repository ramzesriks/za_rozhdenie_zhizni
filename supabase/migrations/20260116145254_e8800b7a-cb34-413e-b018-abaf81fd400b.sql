-- контактные сообщения: убрать все SELECT-политики, затем явно запретить anon и разрешить admin

-- 1) Drop existing SELECT policies to avoid conflicts/redundancy
DROP POLICY IF EXISTS "admin_only_select" ON public.contact_messages;
DROP POLICY IF EXISTS "admin_select_policy" ON public.contact_messages;
DROP POLICY IF EXISTS "deny_anon_select" ON public.contact_messages;
DROP POLICY IF EXISTS "allow_admin_select" ON public.contact_messages;

-- 2) Explicitly deny anonymous SELECT (what the scanner asks for)
CREATE POLICY "deny_anon_select"
ON public.contact_messages
FOR SELECT
TO anon
USING (false);

-- 3) Allow admins to SELECT
CREATE POLICY "allow_admin_select"
ON public.contact_messages
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));


-- 4) Keep only one rate-limiting trigger (avoid duplicates)
DROP TRIGGER IF EXISTS tr_check_message_rate ON public.contact_messages;
DROP FUNCTION IF EXISTS public.check_message_rate();

-- Ensure our newer trigger exists (no-op if already present)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_trigger t
    JOIN pg_class c ON c.oid = t.tgrelid
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE NOT t.tgisinternal
      AND n.nspname = 'public'
      AND c.relname = 'contact_messages'
      AND t.tgname = 'trg_contact_messages_ip_rate_limit'
  ) THEN
    CREATE TRIGGER trg_contact_messages_ip_rate_limit
    BEFORE INSERT ON public.contact_messages
    FOR EACH ROW
    EXECUTE FUNCTION public.contact_messages_set_ip_and_rate_limit();
  END IF;
END
$$;