
-- Drop the trigger first, then the function
DROP TRIGGER IF EXISTS trg_contact_messages_ip_rate_limit ON public.contact_messages;

-- Now drop the function
DROP FUNCTION IF EXISTS public.contact_messages_set_ip_and_rate_limit();
