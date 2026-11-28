// Operator and legal data. Values come from the owner; never fill these from guesswork.
// integrations/placeholder-check.mjs fails the build if an owner placeholder ever ships.
export const OPERATOR = 'Ibrahim Ibrahim';
export const NAME = 'Ibrahim Ibrahim';
export const CONTACT_EMAIL = 'spareforge.dev@gmail.com';
export const COUNTRY = { en: 'Germany', de: 'Deutschland' } as const;
export const ADDRESS = {
  street: 'Scherfeder Straße 18',
  zip: '34414',
  city: 'Warburg',
  country: COUNTRY,
} as const;
/** Date the legal texts were last revised. */
export const UPDATED = '2026-11-28';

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
