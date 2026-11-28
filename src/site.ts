// Operator and legal data. Values come from the owner; never fill these from guesswork.
// integrations/placeholder-check.mjs fails the build if an owner placeholder ever ships.
export const OPERATOR = 'Ibrahim Ibrahim';
export const NAME = 'Ibrahim Ibrahim';
export const CONTACT_EMAIL = 'spareforge.dev@gmail.com';
/** Owner's phone number, shown in the Impressum only (never in footer, JSON-LD, meta or other pages). */
export const CONTACT_PHONE = '+49 177 7829810';
export const CONTACT_PHONE_TEL = 'tel:+491777829810';
export const COUNTRY = { en: 'Germany', de: 'Deutschland' } as const;
export const ADDRESS = {
  street: 'Scherfeder Straße 18',
  zip: '34414',
  city: 'Warburg',
  country: COUNTRY,
} as const;
/** Date the legal texts were last revised. */
export const UPDATED = '2026-11-28';

// Web3Forms access key for the contact form. Web3Forms keys are public by design
// (they sit in front-end HTML and only allow sending mail to the owner's inbox).
// PUBLIC_WEB3FORMS_KEY overrides it at build time. Empty string = no form, mailto fallback.
// The endpoint is only contacted when a visitor ticks the consent box and submits the form.
export const WEB3FORMS_KEY: string =
  (import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined) ?? 'c10fe6b1-1fac-4a64-97dd-e3e61a513469';
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/** Steam app id and the official store widget (iframe). The widget is never loaded without consent, see src/lib/consent.ts. */
export const STEAM_APP_ID = '5626820';
export const STEAM_WIDGET_URL = `https://store.steampowered.com/widget/${STEAM_APP_ID}/`;

export const LINKS = {
  steam: 'https://store.steampowered.com/app/5626820', // Steam store page, status Coming Soon
  discord: 'https://discord.gg/wkMzgF4yV9',
  tiktok: 'https://www.tiktok.com/@spareforge',
  instagram: 'https://www.instagram.com/spareforgegame',
  youtube: 'https://www.youtube.com/@SpareForge',
};
