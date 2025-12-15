CREATE TABLE service_types (
    id SERIAL PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    base_multiplier DECIMAL DEFAULT 1.0,
    requires_two_man BOOLEAN DEFAULT FALSE,
    allows_same_day BOOLEAN DEFAULT TRUE,
    icon_name TEXT,
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);