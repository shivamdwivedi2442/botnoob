-- DPDP Act, 2023 / DPDP Rules, 2025
-- Evidence of explicit, affirmative consent and age confirmation.
-- Run this migration before deploying the updated auth service.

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
