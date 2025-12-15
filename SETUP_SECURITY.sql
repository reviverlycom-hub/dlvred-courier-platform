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

-- Profiles policies
CREATE POLICY "Users can read own profile" ON profiles FOR SELECT USING (auth.uid() = id OR auth.role() = 'service_role');
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id OR auth.role() = 'service_role');
CREATE POLICY "Allow profile creation" ON profiles FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role'));