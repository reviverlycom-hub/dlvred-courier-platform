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
    const { fromPostcode, toPostcode } = await req.json();

    if (!fromPostcode || !toPostcode) {
      throw new Error('Both fromPostcode and toPostcode are required');
    }

    // Get API key from environment or use demo key
    const googleMapsApiKey = Deno.env.get('GOOGLE_MAPS_API_KEY') 
      || Deno.env.get('google_map_api_key')
      || 'AIzaSyCO0kKndUNlmQi3B5mxy4dblg_8WYcuKuk';
    
    if (!googleMapsApiKey) {
      throw new Error('Google Maps API key not configured');
    }

    // Call Google Maps Distance Matrix API
    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(fromPostcode)}&destinations=${encodeURIComponent(toPostcode)}&units=imperial&key=${googleMapsApiKey}`;
    
    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== 'OK') {
      throw new Error(`Google Maps API error: ${data.status}`);
    }

    const element = data.rows[0]?.elements[0];
    
    if (!element || element.status !== 'OK') {
      throw new Error('Could not calculate distance between postcodes');
    }

    // Extract distance in miles and duration in minutes
    const distanceMiles = Math.ceil(element.distance.value / 1609.34); // meters to miles
    const durationMinutes = Math.ceil(element.duration.value / 60); // seconds to minutes

    return new Response(
      JSON.stringify({
        data: {
          distanceMiles,
          durationMinutes,
          fromAddress: data.origin_addresses[0],
          toAddress: data.destination_addresses[0],
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Distance calculation error:', error);
    
    return new Response(
      JSON.stringify({
        error: {
          code: 'DISTANCE_CALCULATION_FAILED',
          message: error.message
        }
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
