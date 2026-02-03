-- Add explicit deny policy for anonymous SELECT on contact_messages
CREATE POLICY "public_no_select" ON public.contact_messages 
FOR SELECT 
TO anon
USING (false);

-- Add explicit deny policy for anonymous SELECT on user_roles
CREATE POLICY "public_no_select" ON public.user_roles 
FOR SELECT 
TO anon
USING (false);