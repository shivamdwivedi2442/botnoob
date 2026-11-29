export const CONSENT_VERSION = '2025-11-29-v1';

export const CONSENT_STORAGE_KEY = 'botnoob_pending_consent';

export const buildConsentPayload = () => ({
  consent_accepted: true,
  age_confirmed: true,
  consent_version: CONSENT_VERSION
});
