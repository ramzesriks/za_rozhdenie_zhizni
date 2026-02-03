import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

/**
 * YooKassa Webhook Handler
 * 
 * This function handles webhook notifications from YooKassa payment service.
 * 
 * IMPORTANT: YooKassa uses IP-based whitelisting for webhook security.
 * You need to whitelist YooKassa's IP addresses in your Supabase project settings
 * or implement Basic Auth validation.
 * 
 * YooKassa Webhook IPs (as of 2024):
 * - 185.71.76.0/27
 * - 185.71.77.0/27
 * - 77.75.153.0/25
 * - 77.75.156.11
 * - 77.75.156.35
 * 
 * Alternatively, you can configure webhook secret in YooKassa dashboard
 * and validate it here using HTTP Basic Auth.
 */

// YooKassa webhook IP ranges for validation
const YOOKASSA_IP_RANGES = [
  '185.71.76.',
  '185.71.77.',
  '77.75.153.',
  '77.75.156.11',
  '77.75.156.35',
];

function isYooKassaIP(ip: string): boolean {
  if (!ip) return false;
  
  return YOOKASSA_IP_RANGES.some(range => {
    if (range.endsWith('.')) {
      // IP range prefix check
      return ip.startsWith(range);
    }
    // Exact IP match
    return ip === range;
  });
}

async function validateBasicAuth(req: Request): Promise<boolean> {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader?.startsWith('Basic ')) {
    return false;
  }

  try {
    const base64Credentials = authHeader.substring(6);
    const credentials = atob(base64Credentials);
    const [username, password] = credentials.split(':');
    
    // YooKassa uses shopId as username and secretKey as password
    const shopId = Deno.env.get('YOOKASSA_SHOP_ID');
    const secretKey = Deno.env.get('YOOKASSA_SECRET_KEY');
    
    return username === shopId && password === secretKey;
  } catch {
    return false;
  }
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Only accept POST requests
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
               req.headers.get('x-real-ip') || 
               'unknown';

    // Security validation: Check IP or Basic Auth
    const isValidIP = isYooKassaIP(ip);
    const isValidAuth = await validateBasicAuth(req);

    if (!isValidIP && !isValidAuth) {
      console.warn(JSON.stringify({
        timestamp: new Date().toISOString(),
        event: 'webhook_unauthorized',
        ip: ip,
        hasAuthHeader: !!req.headers.get('Authorization'),
      }));
      
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const body = await req.json();

    // YooKassa webhook payload structure
    const { type, event, object } = body;

    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      event: 'webhook_received',
      type: type,
      paymentId: object?.id,
      status: object?.status,
      amount: object?.amount?.value,
      ip: ip,
    }));

    // Handle different notification types
    // https://yookassa.ru/developers/using-api/webhooks
    switch (event) {
      case 'payment.succeeded':
        // Payment was successfully completed
        await handlePaymentSuccess(object);
        break;
      
      case 'payment.canceled':
        // Payment was canceled
        await handlePaymentCanceled(object);
        break;
      
      case 'payment.waiting_for_capture':
        // Payment is waiting for capture (for two-stage payments)
        await handlePaymentWaitingCapture(object);
        break;
      
      case 'refund.succeeded':
        // Refund was successfully processed
        await handleRefundSuccess(object);
        break;
      
      default:
        console.log(`Unhandled webhook event: ${event}`);
    }

    // YooKassa expects 200 OK response
    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Webhook processing error:', error);
    
    // Return 200 to prevent YooKassa from retrying
    // Log the error for investigation
    return new Response(
      JSON.stringify({ success: true, note: 'Error logged' }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

async function handlePaymentSuccess(payment: any) {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    event: 'payment_success',
    paymentId: payment.id,
    amount: payment.amount?.value,
    currency: payment.amount?.currency,
    description: payment.description,
    metadata: payment.metadata,
  }));

  // TODO: Implement your business logic here
  // Examples:
  // - Save donation to database
  // - Send confirmation email
  // - Update statistics
  
  /*
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  );
  
  await supabase.from('donations').insert({
    payment_id: payment.id,
    amount: parseFloat(payment.amount.value),
    currency: payment.amount.currency,
    status: 'succeeded',
    donor_email: payment.receipt?.customer?.email,
    created_at: payment.created_at,
  });
  */
}

async function handlePaymentCanceled(payment: any) {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    event: 'payment_canceled',
    paymentId: payment.id,
    cancellation_details: payment.cancellation_details,
  }));

  // TODO: Handle canceled payment
  // - Update database record if exists
  // - Log cancellation reason
}

async function handlePaymentWaitingCapture(payment: any) {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    event: 'payment_waiting_capture',
    paymentId: payment.id,
    amount: payment.amount?.value,
  }));

  // For two-stage payments, you might want to auto-capture
  // This foundation uses one-stage payments (capture: true), so this is informational
}

async function handleRefundSuccess(refund: any) {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    event: 'refund_success',
    refundId: refund.id,
    paymentId: refund.payment_id,
    amount: refund.amount?.value,
  }));

  // TODO: Handle refund
  // - Update donation status in database
  // - Send notification
}
