const CONSENT_VERSION = '2025-11-29-v1';

const CONSENT_TEXT = [
  'I have read the Botnoob Privacy Policy and I give my explicit consent to Botnoob processing my personal data for the following purposes:',
  '1. Creating and securing my account (email address, authentication credentials, IP address and security logs).',
  '2. Hosting and operating the bots I create (bot name, platform, configuration, and any bot tokens or environment variables I add, stored encrypted).',
  '3. Processing payments and maintaining financial records if I purchase a paid plan (UPI ID, order and payment records).',
  '4. Responding to my support requests and meeting legal, tax and security obligations.',
  'I understand that Botnoob does not sell my personal data, that I can access, correct, export or erase my data, withdraw this consent, and appoint a nominee, and that Botnoob will resolve my requests within 90 days. I confirm that I am 18 years of age or older.'
].join(' ');

let tableReady = false;

const ensureConsentTable = async (db) => {
  if (tableReady) return;
  await db.query(`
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
    )
  `);
  await db.query('CREATE INDEX IF NOT EXISTS idx_consent_records_user_id ON consent_records(user_id, accepted_at DESC)');
  await db.query('CREATE INDEX IF NOT EXISTS idx_consent_records_accepted_at ON consent_records(accepted_at)');
  tableReady = true;
};

const recordConsent = async (db, userId, { ipAddress = null, userAgent = null, ageConfirmed = false } = {}) => {
  await ensureConsentTable(db);
  const result = await db.query(
    `INSERT INTO consent_records (user_id, consent_version, consent_text, age_confirmed, ip_address, user_agent)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, accepted_at`,
    [userId, CONSENT_VERSION, CONSENT_TEXT, Boolean(ageConfirmed), ipAddress, userAgent]
  );
  return result.rows[0];
};

module.exports = {
  CONSENT_VERSION,
  CONSENT_TEXT,
  ensureConsentTable,
  recordConsent
};
