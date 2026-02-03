-- Автоматическая очистка сообщений старше 90 дней

-- Функция для удаления старых сообщений
CREATE OR REPLACE FUNCTION public.cleanup_old_contact_messages()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  DELETE FROM public.contact_messages
  WHERE created_at < now() - interval '90 days';
END;
$$;

-- Расписание: pg_cron недоступен в Lovable Cloud, но функцию можно вызывать 
-- из edge function или внешнего cron-сервиса.

-- Комментарий для документации
COMMENT ON FUNCTION public.cleanup_old_contact_messages() IS 
'Удаляет сообщения контактной формы старше 90 дней. Вызывать регулярно (ежедневно) для соблюдения политики хранения данных.';