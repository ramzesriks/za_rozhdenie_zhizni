
-- Add explicit RESTRICTIVE policy to block anonymous SELECT on contact_messages
-- This ensures that even with no permissive policy for anon, there's an explicit denial
CREATE POLICY "anon_no_select" 
ON public.contact_messages 
FOR SELECT 
TO anon
USING (false);
