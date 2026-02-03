-- Add ip_address column to contact_messages
ALTER TABLE public.contact_messages 
ADD COLUMN IF NOT EXISTS ip_address text;

-- Create rate limiting function
CREATE OR REPLACE FUNCTION public.check_message_rate()
RETURNS TRIGGER AS $$
DECLARE
  client_ip text;
  msg_count integer;
BEGIN
  -- Get IP from request headers
  client_ip := coalesce(
    current_setting('request.headers', true)::json->>'x-forwarded-for',
    current_setting('request.headers', true)::json->>'x-real-ip',
    'unknown'
  );
  
  -- Store IP in the new row
  NEW.ip_address := client_ip;
  
  -- Count messages from this IP in the last hour
  SELECT count(*) INTO msg_count
  FROM public.contact_messages
  WHERE ip_address = client_ip
    AND created_at > now() - interval '1 hour';
  
  -- Allow max 5 messages per hour per IP
  IF msg_count >= 5 THEN
    RAISE EXCEPTION 'Слишком много сообщений. Пожалуйста, попробуйте позже.';
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger
DROP TRIGGER IF EXISTS tr_check_message_rate ON public.contact_messages;
CREATE TRIGGER tr_check_message_rate
  BEFORE INSERT ON public.contact_messages
  FOR EACH ROW
  EXECUTE FUNCTION public.check_message_rate();