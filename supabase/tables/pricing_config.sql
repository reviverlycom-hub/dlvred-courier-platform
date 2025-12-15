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