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
    out_of_hours BOOLEAN DEFAULT FALSE,
    congestion_zone BOOLEAN DEFAULT FALSE,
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