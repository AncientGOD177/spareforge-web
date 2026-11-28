// Consent state. Stored only after the visitor clicks a choice (localStorage `sf:consent`), never before.
// Categories: "necessary" is always on and needs no entry; "steam" is the only optional one and starts off.
// Bump CONSENT_VERSION whenever a new optional category is added or the banner texts change materially, so everybody is asked again.
export const CONSENT_KEY = 'sf:consent';
export const CONSENT_VERSION = 2;
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // 12 months

export interface Consent { v: number; ts: string; steam: boolean }

let memory: Consent | null = null; // used when storage is blocked: the choice then applies to this page view only

export function readConsent(): Consent | null {
  let c: Consent | null = memory;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (raw) c = JSON.parse(raw) as Consent;
  } catch { /* blocked or corrupt: fall back to memory */ }
  if (!c || c.v !== CONSENT_VERSION || typeof c.steam !== 'boolean') return null;
  const age = Date.now() - Date.parse(c.ts);
  if (!Number.isFinite(age) || age < 0 || age > MAX_AGE_MS) return null;
  return c;
}

export function writeConsent(steam: boolean): Consent {
  const c: Consent = { v: CONSENT_VERSION, ts: new Date().toISOString(), steam };
  memory = c;
  try { localStorage.setItem(CONSENT_KEY, JSON.stringify(c)); } catch { /* storage blocked */ }
  window.dispatchEvent(new CustomEvent('sf:consent', { detail: c }));
  return c;
}

export const steamAllowed = () => readConsent()?.steam === true;
