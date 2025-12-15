CREATE TABLE saved_addresses (
    id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL,
    label TEXT NOT NULL,
    postcode TEXT NOT NULL,
    address TEXT NOT NULL,
    contact_name TEXT,
    contact_phone TEXT,
    notes TEXT,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);