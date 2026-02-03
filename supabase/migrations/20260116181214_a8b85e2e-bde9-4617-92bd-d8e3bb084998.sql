-- Force enable RLS
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages FORCE ROW LEVEL SECURITY;

-- Drop all existing SELECT policies
DROP POLICY IF EXISTS "deny_anon_select" ON public.contact_messages;
DROP POLICY IF EXISTS "allow_admin_select" ON public.contact_messages;
DROP POLICY IF EXISTS "public_no_select" ON public.contact_messages;

-- Create single PERMISSIVE policy for admin SELECT access only
CREATE POLICY "admin_only_access" 
ON public.contact_messages 
FOR SELECT 
TO authenticated 
USING (has_role(auth.uid(), 'admin'::app_role));