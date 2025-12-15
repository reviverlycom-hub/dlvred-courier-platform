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
    const {
      distanceMiles,
      crewType = 'one_man',
      waitingMinutes = 0,
      stairsFloors = 0,
      heavyItemsCount = 0,
      outOfHours = false,
      congestionZone = false,
      sameDay = false,
      serviceTypeSlug = 'next-day'
    } = await req.json();

    if (!distanceMiles) {
      throw new Error('distanceMiles is required');
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    // Fetch pricing configuration
    const pricingResponse = await fetch(`${supabaseUrl}/rest/v1/pricing_config?select=*&order=id.desc&limit=1`, {
      headers: {
        'Authorization': `Bearer ${serviceRoleKey}`,
        'apikey': serviceRoleKey,
      }
    });

    if (!pricingResponse.ok) {
      throw new Error('Failed to fetch pricing configuration');
    }

    const pricingData = await pricingResponse.json();
    const pricing = pricingData[0];

    // Fetch service type
    const serviceResponse = await fetch(`${supabaseUrl}/rest/v1/service_types?slug=eq.${serviceTypeSlug}&select=*`, {
      headers: {
        'Authorization': `Bearer ${serviceRoleKey}`,
        'apikey': serviceRoleKey,
      }
    });

    if (!serviceResponse.ok) {
      throw new Error('Failed to fetch service type');
    }

    const serviceData = await serviceResponse.json();
    const service = serviceData[0] || { base_multiplier: 1.0 };

    // Calculate base price
    let basePrice = pricing.base_pickup_fee_pence + (distanceMiles * pricing.pence_per_mile);

    // Apply service type multiplier
    basePrice = Math.round(basePrice * parseFloat(service.base_multiplier));

    // Calculate add-ons
    let addOnsPrice = 0;
    
    // Two-man crew
    if (crewType === 'two_man') {
      addOnsPrice += pricing.two_man_day_rate_pence;
    }

    // Stairs
    if (stairsFloors > 0) {
      addOnsPrice += stairsFloors * pricing.stairs_fee_per_floor_pence;
    }

    // Heavy items
    if (heavyItemsCount > 0) {
      addOnsPrice += heavyItemsCount * pricing.heavy_item_fee_pence;
    }

    // Waiting time
    if (waitingMinutes > 0) {
      addOnsPrice += waitingMinutes * pricing.waiting_fee_per_min_pence;
    }

    // Out of hours
    if (outOfHours) {
      addOnsPrice += pricing.out_of_hours_surcharge_pence;
    }

    // Congestion zone
    if (congestionZone) {
      addOnsPrice += pricing.ulez_congestion_fee_pence;
    }

    // Calculate subtotal
    let subtotal = basePrice + addOnsPrice;

    // Apply same-day multiplier
    if (sameDay) {
      subtotal = Math.round(subtotal * parseFloat(pricing.same_day_multiplier));
    }

    // Ensure minimum job fee
    const priceExVat = Math.max(pricing.min_job_fee_pence, subtotal);

    // Calculate VAT
    const vatAmount = Math.round(priceExVat * parseFloat(pricing.vat_rate));
    const priceIncVat = priceExVat + vatAmount;

    return new Response(
      JSON.stringify({
        data: {
          basePrice,
          addOnsPrice,
          priceExVat,
          vatAmount,
          priceIncVat,
          breakdown: {
            basePickupFee: pricing.base_pickup_fee_pence,
            mileageCharge: distanceMiles * pricing.pence_per_mile,
            twoManCrew: crewType === 'two_man' ? pricing.two_man_day_rate_pence : 0,
            stairs: stairsFloors * pricing.stairs_fee_per_floor_pence,
            heavyItems: heavyItemsCount * pricing.heavy_item_fee_pence,
            waiting: waitingMinutes * pricing.waiting_fee_per_min_pence,
            outOfHours: outOfHours ? pricing.out_of_hours_surcharge_pence : 0,
            congestionZone: congestionZone ? pricing.ulez_congestion_fee_pence : 0,
            sameDayMultiplier: sameDay ? pricing.same_day_multiplier : 1.0,
          },
          currency: pricing.currency,
          distanceMiles
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Quote calculation error:', error);
    
    return new Response(
      JSON.stringify({
        error: {
          code: 'QUOTE_CALCULATION_FAILED',
          message: error.message
        }
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
