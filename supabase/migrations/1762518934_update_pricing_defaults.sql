-- Migration: update_pricing_defaults
-- Created at: 1762518934
-- Update pricing_config with requested defaults

-- Clear any existing config and insert new defaults
DELETE FROM pricing_config;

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
    4000,     -- £40 minimum fare (was £30)
    2500,     -- £25 base rate (was £15)
    150,      -- £1.50 per mile (was £1.50)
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

-- Add some useful indexes for performance
CREATE INDEX IF NOT EXISTS idx_pricing_config_updated_at ON pricing_config(updated_at);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at);