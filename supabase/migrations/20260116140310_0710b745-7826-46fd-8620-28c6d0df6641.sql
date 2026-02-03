-- Drop all existing policies on contact_messages
DROP POLICY IF EXISTS "Anyone can submit contact form" ON contact_messages;
DROP POLICY IF EXISTS "Only admins can delete contact messages" ON contact_messages;
DROP POLICY IF EXISTS "Only admins can read contact messages" ON contact_messages;
DROP POLICY IF EXISTS "Only admins can update contact messages" ON contact_messages;
DROP POLICY IF EXISTS "Public can submit messages" ON contact_messages;
DROP POLICY IF EXISTS "Enable insert for everyone" ON contact_messages;
DROP POLICY IF EXISTS "Only admins can manage messages" ON contact_messages;

-- Allow anyone to submit contact form (public access for INSERT only)
CREATE POLICY "Enable insert for everyone"
ON contact_messages
FOR INSERT
TO public
WITH CHECK (true);

-- Only admins can view messages
CREATE POLICY "Only admins can view messages"
ON contact_messages
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- Only admins can update messages
CREATE POLICY "Only admins can update messages"
ON contact_messages
FOR UPDATE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- Only admins can delete messages
CREATE POLICY "Only admins can delete messages"
ON contact_messages
FOR DELETE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));