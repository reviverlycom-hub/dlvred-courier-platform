Deno.serve(async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Max-Age': '86400',
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { bookingId, amount, customerEmail } = await req.json();

    if (!amount || amount <= 0) {
      throw new Error('Valid amount is required');
    }

    if (!bookingId) {
      throw new Error('Booking ID is required');
    }

    // For demo purposes - in production, get from environment
    const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY') || 'sk_test_demo_key';
    
    if (!stripeSecretKey || stripeSecretKey === 'sk_test_demo_key') {
      // Return mock payment intent for demo
      const mockPaymentIntent = {
        id: `pi_demo_${Date.now()}`,
        client_secret: `pi_demo_${Date.now()}_secret`,
        status: 'requires_payment_method',
        amount: Math.round(amount),
        currency: 'gbp'
      };

      return new Response(
        JSON.stringify({
          data: {
            clientSecret: mockPaymentIntent.client_secret,
            paymentIntentId: mockPaymentIntent.id,
            amount: amount,
            currency: 'gbp',
            status: 'demo_mode',
            message: 'Demo mode - Stripe test keys required for real payments'
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Real Stripe integration (when keys are configured)
    const stripeParams = new URLSearchParams();
    stripeParams.append('amount', Math.round(amount).toString());
    stripeParams.append('currency', 'gbp');
    stripeParams.append('payment_method_types[]', 'card');
    stripeParams.append('metadata[booking_id]', bookingId);
    stripeParams.append('metadata[customer_email]', customerEmail || '');

    const stripeResponse = await fetch('https://api.stripe.com/v1/payment_intents', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: stripeParams.toString()
    });

    if (!stripeResponse.ok) {
      const errorData = await stripeResponse.text();
      throw new Error(`Stripe API error: ${errorData}`);
    }

    const paymentIntent = await stripeResponse.json();

    // Update booking with payment intent ID
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const supabaseUrl = Deno.env.get('SUPABASE_URL');

    if (serviceRoleKey && supabaseUrl) {
      await fetch(`${supabaseUrl}/rest/v1/bookings?id=eq.${bookingId}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${serviceRoleKey}`,
          'apikey': serviceRoleKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          payment_intent_id: paymentIntent.id,
          status: 'booked'
        })
      });
    }

    return new Response(
      JSON.stringify({
        data: {
          clientSecret: paymentIntent.client_secret,
          paymentIntentId: paymentIntent.id,
          amount: amount,
          currency: 'gbp',
          status: 'requires_payment_method'
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Payment intent error:', error);
    
    return new Response(
      JSON.stringify({
        error: {
          code: 'PAYMENT_INTENT_FAILED',
          message: error.message
        }
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
