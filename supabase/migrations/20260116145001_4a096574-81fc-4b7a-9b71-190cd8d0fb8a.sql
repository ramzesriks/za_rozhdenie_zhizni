-- Remove restrictive public_no_select policy
DROP POLICY IF EXISTS "public_no_select" ON public.contact_messages;

-- Create permissive admin-only SELECT policy
DROP POLICY IF EXISTS "admin_only_select" ON public.contact_messages;
CREATE POLICY "admin_only_select" 
ON public.contact_messages 
FOR SELECT 
TO authenticated 
USING (has_role(auth.uid(), 'admin'::app_role));