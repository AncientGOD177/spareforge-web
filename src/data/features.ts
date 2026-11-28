import { LINKS } from '../site';

/**
 * Feature flags. The owner flips these; nothing else should.
 * steamTeaser: 'hidden'  -> no Steam section at all, only the line "Steam release planned".
 *              'planned' -> a Steam section with "release planned" and no link.
 *              Once LINKS.steam holds the store URL, the section renders a static wishlist link.
 * The Steam iframe widget is only on /alpha and only loads after consent (see src/lib/consent.ts, SteamWidget.astro).
 */
export const FEATURES = {
  steamTeaser: 'planned' as 'hidden' | 'planned',
  memberCount: false,
};

export const steamLive = () => LINKS.steam.length > 0;
