import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// Security settings finalized for Birth of Life Foundation
// Rate limiting: 10 requests per IP per hour
// Origin validation: Only accepts requests from approved domains

const ALLOWED_ORIGINS = [
  'https://zarozhdenie-zhizni.lovable.app',
  'https://id-preview--8eeeb422-36ad-4eb5-84ab-abebeb61b638.lovable.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

function getCorsHeaders(origin: string | null): Record<string, string> {
  const allowedOrigin = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}

// Rate limiting configuration
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS_PER_IP = 10;
const rateLimitMap = new Map<string, { count: number; windowStart: number }>();

// Allowed return URL origins
const ALLOWED_RETURN_ORIGINS = [
  'https://zarozhdenie-zhizni.lovable.app',
  'https://id-preview--8eeeb422-36ad-4eb5-84ab-abebeb61b638.lovable.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

const DEFAULT_RETURN_URL = 'https://zarozhdenie-zhizni.lovable.app';

// Payment limits
const MIN_AMOUNT = 1;
const MAX_AMOUNT = 1000000; // 1M rubles

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const data = rateLimitMap.get(ip);
  
  if (!data || now - data.windowStart > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, windowStart: now });
    return true;
  }
  
  if (data.count >= MAX_REQUESTS_PER_IP) {
    return false;
  }
  
  data.count++;
  return true;
}

function isAllowedReturnUrl(url: string): boolean {
  if (!url) return false;
  
  try {
    const parsed = new URL(url);
    
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return false;
    }
    
    return ALLOWED_RETURN_ORIGINS.some(allowed => {
      const allowedUrl = new URL(allowed);
      return parsed.origin === allowedUrl.origin;
    });
  } catch {
    return false;
  }
}

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  return ALLOWED_ORIGINS.includes(origin);
}

serve(async (req) => {
  const origin = req.headers.get('origin');
  const corsHeaders = getCorsHeaders(origin);

  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Validate Origin header for non-OPTIONS requests
  if (!isAllowedOrigin(origin)) {
    console.warn(`Rejected request from unauthorized origin: ${origin}`);
    return new Response(
      JSON.stringify({ error: 'Запрос отклонён: недопустимый источник' }),
      { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  try {
    // Rate limiting by IP
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
               req.headers.get('x-real-ip') || 
               'unknown';
    
    if (!checkRateLimit(ip)) {
      console.warn(`Rate limit exceeded for IP: ${ip}`);
      return new Response(
        JSON.stringify({ error: 'Слишком много запросов. Попробуйте позже.' }),
        { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { amount, description, returnUrl } = await req.json();

    // Enhanced amount validation
    if (typeof amount !== 'number' || !isFinite(amount)) {
      return new Response(
        JSON.stringify({ error: 'Некорректная сумма' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (amount < MIN_AMOUNT) {
      return new Response(
        JSON.stringify({ error: 'Сумма должна быть не менее 1 рубля' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (amount > MAX_AMOUNT) {
      return new Response(
        JSON.stringify({ error: `Максимальная сумма пожертвования: ${MAX_AMOUNT.toLocaleString('ru-RU')} ₽` }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate and sanitize returnUrl
    let safeReturnUrl = DEFAULT_RETURN_URL;
    if (returnUrl) {
      if (isAllowedReturnUrl(returnUrl)) {
        safeReturnUrl = returnUrl;
      } else {
        console.warn(`Rejected invalid returnUrl: ${returnUrl} from IP: ${ip}`);
      }
    }

    const shopId = Deno.env.get('YOOKASSA_SHOP_ID');
    const secretKey = Deno.env.get('YOOKASSA_SECRET_KEY');

    if (!shopId || !secretKey) {
      console.error('YooKassa credentials not configured');
      return new Response(
        JSON.stringify({ error: 'Платежная система не настроена' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const idempotencyKey = crypto.randomUUID();

    // Log payment attempt (without sensitive data)
    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      event: 'payment_attempt',
      amount: amount,
      ip: ip,
      origin: origin,
    }));

    const response = await fetch('https://api.yookassa.ru/v3/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotence-Key': idempotencyKey,
        'Authorization': 'Basic ' + btoa(`${shopId}:${secretKey}`),
      },
      body: JSON.stringify({
        amount: {
          value: amount.toFixed(2),
          currency: 'RUB',
        },
        confirmation: {
          type: 'redirect',
          return_url: safeReturnUrl,
        },
        capture: true,
        description: description || 'Пожертвование в фонд «За Рождение Жизни»',
        metadata: {
          source: 'website',
          ip: ip,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('YooKassa API error:', data);
      return new Response(
        JSON.stringify({ error: data.description || 'Ошибка создания платежа' }),
        { status: response.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        paymentId: data.id,
        confirmationUrl: data.confirmation.confirmation_url,
        status: data.status,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Payment creation error:', error);
    return new Response(
      JSON.stringify({ error: 'Внутренняя ошибка сервера' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
