-- User Roles & Bot Enums
CREATE TYPE user_role AS ENUM ('user', 'employee', 'super_admin');
CREATE TYPE bot_platform AS ENUM ('telegram', 'discord');
CREATE TYPE bot_status AS ENUM ('active', 'paused', 'banned');

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role user_role DEFAULT 'user',
    plan_tier TEXT DEFAULT 'free_byok',
    plan_expires_at TIMESTAMP WITH TIME ZONE,
    is_banned BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Refresh Tokens Table (For Rotation & Revocation)
CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    token TEXT UNIQUE NOT NULL,
    revoked BOOLEAN DEFAULT false,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bots Table (Telegram & Discord)
CREATE TABLE bots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name TEXT DEFAULT 'Untitled Bot',
    platform bot_platform NOT NULL,
    github_repo_url TEXT,
    encrypted_bot_token TEXT NOT NULL,
    encrypted_env_vars TEXT,
    custom_code TEXT,
    runtime TEXT DEFAULT 'nodejs',
    bot_files JSONB DEFAULT '{}'::jsonb,
    status bot_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bot Collaborators Table
CREATE TABLE bot_collaborators (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bot_id UUID REFERENCES bots(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role TEXT DEFAULT 'editor',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(bot_id, user_id)
);

-- User AI Keys (BYOK & MCP) Table
CREATE TABLE user_ai_keys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    provider TEXT NOT NULL, -- 'openai', 'anthropic', 'google'
    encrypted_key TEXT NOT NULL,
    mcp_tokens JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Pricing Configs Table (Controlled by Super Admin)
CREATE TABLE pricing_configs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plan_name TEXT UNIQUE NOT NULL,
    price_monthly NUMERIC NOT NULL,
    duration_days INT DEFAULT 30,
    max_bots INT NOT NULL DEFAULT 10,
    features JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Safe migrations for existing databases (profiles are stored in the users table)
ALTER TABLE users ADD COLUMN IF NOT EXISTS plan_expires_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS max_bots INT;
ALTER TABLE pricing_configs ADD COLUMN IF NOT EXISTS duration_days INT DEFAULT 30;
UPDATE pricing_configs SET duration_days = 30 WHERE duration_days IS NULL;

-- Discount Coupons Table
CREATE TABLE discount_coupons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE NOT NULL,
    discount_percent NUMERIC NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT true
);

-- Support Tickets Table
CREATE TABLE support_tickets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    subject TEXT NOT NULL,
    message TEXT DEFAULT '',
    status TEXT DEFAULT 'open',
    priority TEXT DEFAULT 'medium',
    replies JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bot Templates Table (Managed by Super Admin)
CREATE TABLE IF NOT EXISTS bot_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    platform TEXT NOT NULL DEFAULT 'telegram',
    description TEXT DEFAULT '',
    starter_code TEXT DEFAULT '',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Safe migrations if an older templates table used different column names
ALTER TABLE bot_templates ADD COLUMN IF NOT EXISTS name TEXT;
ALTER TABLE bot_templates ADD COLUMN IF NOT EXISTS platform TEXT DEFAULT 'telegram';
ALTER TABLE bot_templates ADD COLUMN IF NOT EXISTS description TEXT DEFAULT '';
ALTER TABLE bot_templates ADD COLUMN IF NOT EXISTS starter_code TEXT DEFAULT '';
ALTER TABLE bot_templates ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- SwiftUPI Transactions Table
CREATE TABLE swiftupi_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    amount NUMERIC NOT NULL,
    status TEXT DEFAULT 'pending',
    upi_id TEXT,
    transaction_ref TEXT UNIQUE,
    plan_name TEXT,
    gateway_payment_id TEXT,
    coupon_code TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Razorpay Orders & Payments
CREATE TABLE IF NOT EXISTS razorpay_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id TEXT UNIQUE NOT NULL,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    plan_name TEXT NOT NULL,
    amount NUMERIC,
    currency TEXT DEFAULT 'INR',
    duration_days INT DEFAULT 30,
    status TEXT DEFAULT 'created',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS razorpay_payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id TEXT UNIQUE NOT NULL,
    order_id TEXT,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    plan_name TEXT,
    amount NUMERIC,
    status TEXT DEFAULT 'captured',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Performance Indexes (B-Tree & Composite)
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_razorpay_orders_order ON razorpay_orders(order_id);
CREATE INDEX IF NOT EXISTS idx_razorpay_payments_payment ON razorpay_payments(payment_id);
CREATE INDEX IF NOT EXISTS idx_razorpay_payments_order ON razorpay_payments(order_id);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id, revoked);
CREATE INDEX idx_bots_owner_id ON bots(owner_id);
CREATE INDEX idx_bots_status ON bots(status);
CREATE INDEX idx_bot_collaborators_bot_id ON bot_collaborators(bot_id);
CREATE INDEX idx_bot_collaborators_user_id ON bot_collaborators(user_id);
CREATE INDEX idx_user_ai_keys_user_id ON user_ai_keys(user_id);
CREATE INDEX idx_support_tickets_user_id ON support_tickets(user_id);
CREATE INDEX idx_support_tickets_status ON support_tickets(status);
CREATE INDEX idx_swiftupi_tx_user_status ON swiftupi_transactions(user_id, status);
CREATE INDEX idx_swiftupi_tx_gateway_payment ON swiftupi_transactions(gateway_payment_id);

-- Zero-Knowledge Employee View (Strictly hides encrypted_bot_token)
CREATE VIEW employee_bot_overview AS
SELECT 
    b.id AS bot_id,
    b.name AS bot_name,
    b.platform,
    b.status,
    b.created_at,
    u.email AS owner_email,
    u.plan_tier,
    u.is_banned
FROM bots b
JOIN users u ON b.owner_id = u.id;

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE refresh_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE bots ENABLE ROW LEVEL SECURITY;
ALTER TABLE bot_collaborators ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_ai_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE swiftupi_transactions ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY user_read_own ON users FOR SELECT USING (auth.uid() = id);

CREATE POLICY owner_all_bots ON bots FOR ALL 
USING (owner_id = auth.uid());

CREATE POLICY collaborator_view_bots ON bots FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM bot_collaborators 
        WHERE bot_collaborators.bot_id = bots.id 
        AND bot_collaborators.user_id = auth.uid()
    )
);

CREATE POLICY owner_all_ai_keys ON user_ai_keys FOR ALL 
USING (user_id = auth.uid());

CREATE POLICY user_own_tickets ON support_tickets FOR ALL
USING (user_id = auth.uid());

CREATE POLICY user_view_own_tx ON swiftupi_transactions FOR SELECT
USING (user_id = auth.uid());

-- Seed Default Pricing Plans
INSERT INTO pricing_configs (plan_name, price_monthly, duration_days, max_bots, features) VALUES
('free_byok', 0, 30, 10, '{"byok": true, "mcp": true, "auto_sleep": true}'),
('byok_pro', 299, 30, 25, '{"byok": true, "mcp": true, "uptime_24_7": true, "upi_webhooks": true}'),
('botnoob_ultra', 999, 30, 100, '{"built_in_ai": true, "byok": true, "priority_cpu": true, "uptime_24_7": true}')
ON CONFLICT (plan_name) DO NOTHING;

-- DPDP Act, 2023 / DPDP Rules, 2025: explicit consent evidence
CREATE TABLE IF NOT EXISTS consent_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    consent_version TEXT NOT NULL,
    consent_text TEXT NOT NULL,
    age_confirmed BOOLEAN NOT NULL DEFAULT false,
    ip_address INET,
    user_agent TEXT,
    accepted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    withdrawn_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_consent_records_user_id
    ON consent_records(user_id, accepted_at DESC);

CREATE INDEX IF NOT EXISTS idx_consent_records_accepted_at
    ON consent_records(accepted_at);

ALTER TABLE consent_records ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename = 'consent_records'
          AND policyname = 'user_read_own_consent'
    ) THEN
        CREATE POLICY user_read_own_consent ON consent_records
            FOR SELECT USING (auth.uid() = user_id);
    END IF;
END $$;
