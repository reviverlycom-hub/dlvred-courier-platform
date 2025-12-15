CREATE TABLE capacity_limits (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL UNIQUE,
    max_jobs INTEGER NOT NULL DEFAULT 10,
    current_bookings INTEGER DEFAULT 0,
    is_blackout_date BOOLEAN DEFAULT FALSE,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);