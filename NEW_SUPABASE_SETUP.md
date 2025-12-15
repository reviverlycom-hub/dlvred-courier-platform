# Setting Up New Supabase Project for DLVRED

## 🚀 Quick Start Guide

### Step 1: Create New Supabase Project
1. Go to https://supabase.com
2. Sign up/Login to your account
3. Click "New Project"
4. Choose your organization
5. Fill in project details:
   - **Name**: `dlvred-courier`
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose closest to your location
6. Click "Create new project"
7. Wait 1-2 minutes for setup to complete

### Step 2: Get Your New Credentials
Once your project is ready, go to Settings > API:
- **Project URL**: `https://[your-project-id].supabase.co`
- **Anon Key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (long key)

### Step 3: Update Frontend Configuration
Replace the credentials in `dlvred-courier/src/lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js';

// Replace these with your new project credentials:
const supabaseUrl = 'https://[your-new-project-id].supabase.co';
const supabaseAnonKey = '[your-new-anon-key]';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

### Step 4: Run Database Setup
Go to your Supabase dashboard > SQL Editor and run these in order:

#### 4.1: Create All Tables
```sql
-- Create profiles table
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    phone TEXT,
    role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'operator', 'admin')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create pricing_config table
CREATE TABLE pricing_config (
    id SERIAL PRIMARY KEY,
    min_job_fee_pence INTEGER DEFAULT 3000,
    base_pickup_fee_pence INTEGER DEFAULT 1500,
    pence_per_mile INTEGER DEFAULT 150,
    two_man_day_rate_pence INTEGER DEFAULT 20000,
    two_man_pro_rata_per_hour_pence INTEGER DEFAULT 2500,
    stairs_fee_per_floor_pence INTEGER DEFAULT 500,
    heavy_item_fee_pence INTEGER DEFAULT 1000,
    waiting_fee_per_min_pence INTEGER DEFAULT 100,
    out_of_hours_surcharge_pence INTEGER DEFAULT 2000,
    ulez_congestion_fee_pence INTEGER DEFAULT 1500,
    same_day_multiplier DECIMAL DEFAULT 1.25,
    next_day_multiplier DECIMAL DEFAULT 1.0,
    vat_rate DECIMAL DEFAULT 0.20,
    currency TEXT DEFAULT 'GBP',
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    updated_by UUID
);

-- Create service_types table
CREATE TABLE service_types (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    base_multiplier DECIMAL DEFAULT 1.0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create bookings table
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_reference TEXT UNIQUE NOT NULL,
    customer_id UUID,
    status TEXT DEFAULT 'quote' CHECK (status IN ('quote', 'booked', 'confirmed', 'en_route', 'on_site', 'delivered', 'cancelled')),
    service_type_id INTEGER,
    pickup_postcode TEXT NOT NULL,
    pickup_address TEXT NOT NULL,
    pickup_name TEXT,
    pickup_phone TEXT,
    pickup_email TEXT,
    pickup_notes TEXT,
    delivery_postcode TEXT NOT NULL,
    delivery_address TEXT NOT NULL,
    delivery_name TEXT,
    delivery_phone TEXT,
    delivery_email TEXT,
    delivery_notes TEXT,
    scheduled_date DATE,
    time_slot TEXT CHECK (time_slot IN ('am', 'pm', 'evening', 'exact')),
    exact_time TIME,
    distance_miles DECIMAL,
    crew_type TEXT DEFAULT 'one_man' CHECK (crew_type IN ('one_man', 'two_man')),
    waiting_minutes INTEGER DEFAULT 0,
    stairs_floors INTEGER DEFAULT 0,
    heavy_items_count INTEGER DEFAULT 0,
    requires_assembly BOOLEAN DEFAULT FALSE,
    out_of_hours BOOLEAN DEFAULT_zone BOOLEAN DEFAULT FALSE,
    congestion FALSE,
    base_price_pence INTEGER,
    add_ons_price_pence INTEGER DEFAULT 0,
    total_price_ex_vat_pence INTEGER,
    vat_amount_pence INTEGER,
    total_price_inc_vat_pence INTEGER,
    price_locked BOOLEAN DEFAULT FALSE,
    payment_status TEXT DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'deposit_paid', 'paid', 'refunded')),
    payment_intent_id TEXT,
    quote_expires_at TIMESTAMPTZ,
    driver_id UUID,
    tracking_url TEXT,
    signature_url TEXT,
    delivery_photos TEXT[],
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create other supporting tables
CREATE TABLE booking_items (
    id SERIAL PRIMARY KEY,
    booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
    item_description TEXT NOT NULL,
    quantity INTEGER DEFAULT 1,
    weight_kg DECIMAL,
    dimensions_cm TEXT,
    fragile BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE saved_addresses (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id),
    label TEXT NOT NULL,
    postcode TEXT NOT NULL,
    address TEXT NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT DEFAULT 'info',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE promo_codes (
    id SERIAL PRIMARY KEY,
    code TEXT UNIQUE NOT NULL,
    description TEXT,
    discount_percentage DECIMAL,
    discount_amount_pence INTEGER,
    min_order_value_pence INTEGER,
    max_uses INTEGER,
    current_uses INTEGER DEFAULT 0,
    valid_from TIMESTAMPTZ,
    valid_until TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE capacity_limits (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    time_slot TEXT CHECK (time_slot IN ('am', 'pm', 'evening', 'exact')),
    max_bookings INTEGER DEFAULT 10,
    current_bookings INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(date, time_slot)
);
```

#### 4.2: Enable RLS (Row Level Security)
```sql
-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE promo_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE capacity_limits ENABLE ROW LEVEL SECURITY;

-- Policies for pricing_config (public read, admin write)
CREATE POLICY "Public can read pricing" ON pricing_config FOR SELECT USING (true);
CREATE POLICY "Service role can manage pricing" ON pricing_config FOR ALL USING (auth.role() = 'service_role');

-- Policies for service_types (public read)
CREATE POLICY "Public can read services" ON service_types FOR SELECT USING (true);
CREATE POLICY "Service role can manage services" ON service_types FOR ALL USING (auth.role() = 'service_role');

-- Policies for bookings (customers see own, service_role sees all)
CREATE POLICY "Customers see own bookings" ON bookings FOR SELECT USING (
  auth.uid() = customer_id OR auth.role() = 'service_role'
);
CREATE POLICY "Allow booking creation" ON bookings FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role'));
CREATE POLICY "Service role can update bookings" ON bookings FOR UPDATE USING (auth.role() = 'service_role');
```

#### 4.3: Insert Default Data
```sql
-- Insert default pricing configuration
INSERT INTO pricing_config (
  min_job_fee_pence,
  base_pickup_fee_pence, 
  pence_per_mile,
  two_man_day_rate_pence,
  two_man_pro_rata_per_hour_pence,
  stairs_fee_per_floor_pence,
  heavy_item_fee_pence,
  waiting_fee_per_min_pence,
  out_of_hours_surcharge_pence,
  ulez_congestion_fee_pence,
  same_day_multiplier,
  next_day_multiplier,
  vat_rate,
  currency
) VALUES (
  4000,     -- £40 minimum fare
  2500,     -- £25 base rate
  150,      -- £1.50 per mile
  20000,    -- £200 two-man day rate
  2500,     -- £25 two-man pro-rata per hour
  500,      -- £5 stairs fee per floor
  1000,     -- £10 heavy item fee
  100,      -- £1 waiting fee per minute
  2000,     -- £20 out of hours surcharge
  1500,     -- £15 ULEZ/congestion fee
  1.25,     -- 25% same-day surcharge
  1.0,      -- No next-day multiplier
  0.20,     -- 20% VAT
  'GBP'
);

-- Insert default service types
INSERT INTO service_types (name, slug, description, base_multiplier) VALUES
('Same-Day Delivery', 'same-day', 'Urgent delivery within the same day', 1.25),
('Next-Day Delivery', 'next-day', 'Standard next-day delivery service', 1.0),
('White-Glove Service', 'white-glove', 'Premium service with assembly included', 1.5);
```

#### 4.4: Create Storage Buckets (Optional)
```sql
-- Create storage buckets for file uploads
INSERT INTO storage.buckets (id, name, public) VALUES ('booking-photos', 'booking-photos', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('delivery-proofs', 'delivery-proofs', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('documents', 'documents', true);

-- Storage policies
CREATE POLICY "Public read booking photos" ON storage.objects FOR SELECT USING (bucket_id = 'booking-photos');
CREATE POLICY "Allow upload booking photos" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'booking-photos' AND auth.role() IN ('anon', 'service_role'));
```

### Step 5: Enable Authentication
1. Go to Authentication > Settings
2. Set Site URL: `http://localhost:5173` (for development)
3. Enable Email provider (should be enabled by default)
4. Save changes

### Step 6: Create Test User
1. Go to Authentication > Users
2. Click "Add User"
3. Enter test credentials:
   - Email: `driver@dlvred.com`
   - Password: `driver123` (or your choice)
4. Click "Create User"

### Step 7: Test the Connection
1. Start your dev server: `npm run dev`
2. Visit: `http://localhost:5173`
3. Scroll to footer and click "Driver Login"
4. Use your test credentials
5. Should redirect to admin dashboard!

## 🔧 Optional: Deploy Edge Functions

If you want the quote calculation to work, you'll need to deploy the edge functions. This requires the Supabase CLI.

### Install Supabase CLI
```bash
npm install -g supabase
```

### Deploy Functions
```bash
supabase login
supabase link --project-ref [your-project-id]
supabase functions deploy calculate-distance
supabase functions deploy calculate-quote
supabase functions deploy create-booking
```

## 🎉 You're Ready!

Once completed, your Operator Mobile Admin will be fully functional:
- ✅ Driver login working
- ✅ Price Commander with live data
- ✅ Dispatcher with booking management
- ✅ Mobile-responsive design
- ✅ Authentication protection

## 🆘 Troubleshooting

**Still getting "Failed to fetch"?**
- Check that you updated the supabase.ts file with new credentials
- Verify the Site URL is set correctly in Auth settings
- Check browser console for detailed error messages

**Login not working?**
- Ensure you created a test user
- Check that RLS policies are applied
- Verify authentication is enabled

The new project will be completely independent and give you full control over your DLVRED courier platform!