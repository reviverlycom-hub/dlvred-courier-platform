CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    booking_id UUID NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('email',
    'sms',
    'push')),
    recipient TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending',
    'sent',
    'failed',
    'delivered')),
    sent_at TIMESTAMPTZ,
    error_message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);