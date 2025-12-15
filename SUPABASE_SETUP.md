# Supabase Backend Setup Guide

## Prerequisites
1. Supabase account (https://supabase.com)
2. Access to the project: `nvmvjklvdmliynjqhufc`

## Step 1: Database Setup

### Run Migrations
1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Run the migrations in order:

```sql
-- First: RLS Policies
-- Content from: supabase/migrations/1762346104_setup_rls_policies.sql

-- Second: Pricing Defaults  
-- Content from: supabase/migrations/1762518934_update_pricing_defaults.sql
```

### Verify Tables
Check that these tables exist:
- `profiles`
- `pricing_config` 
- `service_types`
- `bookings`
- `booking_items`
- `saved_addresses`
- `notifications`
- `promo_codes`
- `capacity_limits`

## Step 2: Authentication Setup

### Enable Auth Providers
1. Go to Authentication > Settings
2. Enable Email provider (should be enabled by default)
3. Configure site URL: `http://localhost:5173` (for development)

### Create Test User
1. Go to Authentication > Users
2. Create a test user for driver access
3. Note the email/password for testing

## Step 3: Edge Functions Setup

### Install Supabase CLI
```bash
npm install -g supabase
```

### Login and Link Project
```bash
supabase login
supabase link --project-ref nvmvjklvdmliynjqhufc
```

### Deploy Functions
```bash
supabase functions deploy calculate-distance
supabase functions deploy calculate-quote
supabase functions deploy create-booking
```

## Step 4: Environment Variables

Ensure these are set in your Supabase project:
- `SUPABASE_URL` (should be automatic)
- `SUPABASE_SERVICE_ROLE_KEY` (from project settings)

## Step 5: Test Connection

1. Visit: `http://localhost:5173/login`
2. Use the test credentials you created
3. Should redirect to `/admin` dashboard

## Troubleshooting

### "Failed to fetch" Error
- Check if Supabase project is active
- Verify network connectivity
- Check browser console for detailed errors

### Authentication Issues
- Ensure site URL is correctly configured
- Check RLS policies aren't blocking access
- Verify auth is enabled in project settings

### Database Connection Issues
- Confirm migrations were applied
- Check table structures match expected schema
- Verify service role key has proper permissions

## Quick Test Commands

Test the connection in browser console:
```javascript
import { supabase } from './src/lib/supabase.js'
console.log('Testing connection...', supabase)
```

## Project Structure
```
supabase/
├── functions/           # Edge functions
├── migrations/          # Database migrations  
├── tables/             # Table definitions
└── config.toml         # Supabase configuration
```

## Next Steps
1. Set up the Supabase project
2. Run database migrations
3. Deploy edge functions
4. Create test user
5. Test authentication flow
6. Access admin dashboard

For production deployment, update the site URL in Supabase Auth settings to your production domain.