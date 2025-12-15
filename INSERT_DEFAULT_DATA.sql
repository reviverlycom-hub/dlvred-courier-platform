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