CREATE TABLE booking_items (
    id SERIAL PRIMARY KEY,
    booking_id UUID NOT NULL,
    item_type TEXT NOT NULL,
    quantity INTEGER DEFAULT 1,
    description TEXT,
    length_cm DECIMAL,
    width_cm DECIMAL,
    height_cm DECIMAL,
    weight_kg DECIMAL,
    photo_urls TEXT[],
    special_handling TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);