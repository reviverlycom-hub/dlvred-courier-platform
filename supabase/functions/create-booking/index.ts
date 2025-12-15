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
    const bookingData = await req.json();

    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const supabaseUrl = Deno.env.get('SUPABASE_URL');

    if (!serviceRoleKey || !supabaseUrl) {
      throw new Error('Supabase configuration missing');
    }

    // Generate unique booking reference
    const bookingReference = `DLV${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substring(2, 5).toUpperCase()}`;

    // Set quote expiry (7 days from now)
    const quoteExpiresAt = new Date();
    quoteExpiresAt.setDate(quoteExpiresAt.getDate() + 7);

    // Prepare booking data
    const booking = {
      booking_reference: bookingReference,
      customer_id: bookingData.customerId || null,
      status: bookingData.status || 'quote',
      service_type_id: bookingData.serviceTypeId || null,
      pickup_postcode: bookingData.pickupPostcode,
      pickup_address: bookingData.pickupAddress,
      pickup_name: bookingData.pickupName || null,
      pickup_phone: bookingData.pickupPhone || null,
      pickup_email: bookingData.pickupEmail || null,
      pickup_notes: bookingData.pickupNotes || null,
      delivery_postcode: bookingData.deliveryPostcode,
      delivery_address: bookingData.deliveryAddress,
      delivery_name: bookingData.deliveryName || null,
      delivery_phone: bookingData.deliveryPhone || null,
      delivery_email: bookingData.deliveryEmail || null,
      delivery_notes: bookingData.deliveryNotes || null,
      scheduled_date: bookingData.scheduledDate || null,
      time_slot: bookingData.timeSlot || null,
      exact_time: bookingData.exactTime || null,
      distance_miles: bookingData.distanceMiles,
      crew_type: bookingData.crewType || 'one_man',
      waiting_minutes: bookingData.waitingMinutes || 0,
      stairs_floors: bookingData.stairsFloors || 0,
      heavy_items_count: bookingData.heavyItemsCount || 0,
      requires_assembly: bookingData.requiresAssembly || false,
      out_of_hours: bookingData.outOfHours || false,
      congestion_zone: bookingData.congestionZone || false,
      base_price_pence: bookingData.basePricePence,
      add_ons_price_pence: bookingData.addOnsPricePence || 0,
      total_price_ex_vat_pence: bookingData.totalPriceExVatPence,
      vat_amount_pence: bookingData.vatAmountPence,
      total_price_inc_vat_pence: bookingData.totalPriceIncVatPence,
      price_locked: bookingData.priceLocked || false,
      payment_status: bookingData.paymentStatus || 'unpaid',
      payment_intent_id: bookingData.paymentIntentId || null,
      quote_expires_at: quoteExpiresAt.toISOString()
    };

    // Insert booking
    const bookingResponse = await fetch(`${supabaseUrl}/rest/v1/bookings`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${serviceRoleKey}`,
        'apikey': serviceRoleKey,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify(booking)
    });

    if (!bookingResponse.ok) {
      const errorText = await bookingResponse.text();
      throw new Error(`Failed to create booking: ${errorText}`);
    }

    const createdBooking = await bookingResponse.json();
    const bookingId = createdBooking[0].id;

    // Insert booking items if provided
    if (bookingData.items && bookingData.items.length > 0) {
      const items = bookingData.items.map(item => ({
        booking_id: bookingId,
        item_type: item.itemType,
        quantity: item.quantity || 1,
        description: item.description || null,
        length_cm: item.lengthCm || null,
        width_cm: item.widthCm || null,
        height_cm: item.heightCm || null,
        weight_kg: item.weightKg || null,
        photo_urls: item.photoUrls || [],
        special_handling: item.specialHandling || null
      }));

      const itemsResponse = await fetch(`${supabaseUrl}/rest/v1/booking_items`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${serviceRoleKey}`,
          'apikey': serviceRoleKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(items)
      });

      if (!itemsResponse.ok) {
        console.error('Failed to insert booking items, but booking was created');
      }
    }

    return new Response(
      JSON.stringify({
        data: {
          booking: createdBooking[0],
          bookingReference,
          bookingId
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Create booking error:', error);
    
    return new Response(
      JSON.stringify({
        error: {
          code: 'CREATE_BOOKING_FAILED',
          message: error.message
        }
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
