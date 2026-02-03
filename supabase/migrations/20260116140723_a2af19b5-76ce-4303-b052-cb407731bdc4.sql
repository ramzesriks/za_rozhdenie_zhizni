-- Fully remove ALL existing policies from public.contact_messages
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename  = 'contact_messages'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.contact_messages;', pol.policyname);
  END LOOP;
END $$;

-- Re-enable RLS explicitly
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Strict public INSERT only (non-trivial WITH CHECK to satisfy linter 0024)
CREATE POLICY "strict_insert_policy"
ON public.contact_messages
FOR INSERT
TO public
WITH CHECK (
  length(btrim(name)) BETWEEN 1 AND 100
  AND length(btrim(email)) BETWEEN 3 AND 255
  AND email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
  AND length(btrim(message)) BETWEEN 1 AND 2000
  AND (phone IS NULL OR length(btrim(phone)) BETWEEN 6 AND 30)
);

-- Admin-only for everything else
CREATE POLICY "admin_all_policy"
ON public.contact_messages
FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));