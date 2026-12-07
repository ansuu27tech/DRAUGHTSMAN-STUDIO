/**
 * DPDP Act, 2023 — First-Party Cookie & Browser Storage Consent Utility
 *
 * Manages timestamped consent receipts in localStorage (`ds_dpdp_cookie_consent_v1`)
 * with 180-day statutory expiry (aligned with CERT-In / DPDP audit windows) and
 * enforces removal of optional functional storage when consent is withheld or withdrawn.
 */

export const CONSENT_STORAGE_KEY = 'ds_dpdp_cookie_consent_v1';
export const CONSENT_VERSION = 1;
const CONSENT_TTL_MS = 180 * 24 * 60 * 60 * 1000; // 180 days

export function readCookieConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.functional !== 'boolean' ||
      typeof parsed.expiresAt !== 'number'
    ) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }
    if (Date.now() > parsed.expiresAt) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function isFunctionalStorageAllowed() {
  const record = readCookieConsent();
  return Boolean(record && record.functional === true);
}

export function saveCookieConsent({ functional }) {
  const allowFunctional = Boolean(functional);
  const now = Date.now();
  const record = {
    version: CONSENT_VERSION,
    essential: true,
    functional: allowFunctional,
    choice: allowFunctional ? 'all' : 'essential',
    updatedAt: new Date(now).toISOString(),
    expiresAt: now + CONSENT_TTL_MS,
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
      if (!allowFunctional) {
        window.localStorage.removeItem('theme');
      }
    } catch {
      // Ignore storage quota / private mode errors
    }

    window.dispatchEvent(
      new CustomEvent('ds:cookie-consent-updated', {
        detail: record,
      })
    );
  }

  return record;
}
