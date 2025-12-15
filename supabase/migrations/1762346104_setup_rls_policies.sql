-- Migration: setup_rls_policies
-- Created at: 1762346104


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

-- Profiles: Users can read their own profile, service_role can do anything
CREATE POLICY "Users can read own profile" ON profiles
  FOR SELECT USING (auth.uid() = id OR auth.role() = 'service_role');

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id OR auth.role() = 'service_role');

CREATE POLICY "Allow profile creation" ON profiles
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role'));

-- Pricing config: Public read, admin/service_role write
CREATE POLICY "Public can read pricing" ON pricing_config
  FOR SELECT USING (true);

CREATE POLICY "Service role can manage pricing" ON pricing_config
  FOR ALL USING (auth.role() = 'service_role');

-- Service types: Public read, admin/service_role write
CREATE POLICY "Public can read services" ON service_types
  FOR SELECT USING (true);

CREATE POLICY "Service role can manage services" ON service_types
  FOR ALL USING (auth.role() = 'service_role');

-- Bookings: Customers see own bookings, service_role sees all
CREATE POLICY "Customers see own bookings" ON bookings
  FOR SELECT USING (
    auth.uid() = customer_id 
    OR auth.role() = 'service_role'
  );

CREATE POLICY "Allow booking creation via edge function" ON bookings
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role'));

CREATE POLICY "Service role can update bookings" ON bookings
  FOR UPDATE USING (auth.role() = 'service_role');

CREATE POLICY "Service role can delete bookings" ON bookings
  FOR DELETE USING (auth.role() = 'service_role');

-- Booking items: Follow booking permissions
CREATE POLICY "Items follow booking permissions" ON booking_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM bookings 
      WHERE bookings.id = booking_items.booking_id 
      AND (bookings.customer_id = auth.uid() OR auth.role() = 'service_role')
    )
  );

CREATE POLICY "Allow item creation via edge function" ON booking_items
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role'));

CREATE POLICY "Service role can manage items" ON booking_items
  FOR ALL USING (auth.role() = 'service_role');

-- Saved addresses: Users see own addresses
CREATE POLICY "Users see own addresses" ON saved_addresses
  FOR SELECT USING (auth.uid() = user_id OR auth.role() = 'service_role');

CREATE POLICY "Users manage own addresses" ON saved_addresses
  FOR ALL USING (auth.uid() = user_id OR auth.role() = 'service_role');

-- Notifications: Service role only
CREATE POLICY "Service role manages notifications" ON notifications
  FOR ALL USING (auth.role() = 'service_role');

-- Promo codes: Public read active, service_role write
CREATE POLICY "Public read active promo codes" ON promo_codes
  FOR SELECT USING (is_active = true OR auth.role() = 'service_role');

CREATE POLICY "Service role manages promo codes" ON promo_codes
  FOR ALL USING (auth.role() = 'service_role');

-- Capacity limits: Public read, service_role write
CREATE POLICY "Public read capacity" ON capacity_limits
  FOR SELECT USING (true);

CREATE POLICY "Service role manages capacity" ON capacity_limits
  FOR ALL USING (auth.role() = 'service_role');

-- Storage policies for booking-photos bucket
CREATE POLICY "Public read booking photos" ON storage.objects
  FOR SELECT USING (bucket_id = 'booking-photos');

CREATE POLICY "Allow upload booking photos" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'booking-photos'
    AND (auth.role() IN ('anon', 'service_role'))
  );

-- Storage policies for delivery-proofs bucket
CREATE POLICY "Public read delivery proofs" ON storage.objects
  FOR SELECT USING (bucket_id = 'delivery-proofs');

CREATE POLICY "Allow upload delivery proofs" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'delivery-proofs'
    AND (auth.role() IN ('anon', 'service_role'))
  );

-- Storage policies for documents bucket
CREATE POLICY "Public read documents" ON storage.objects
  FOR SELECT USING (bucket_id = 'documents');

CREATE POLICY "Allow upload documents" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'documents'
    AND (auth.role() IN ('anon', 'service_role'))
  );
;