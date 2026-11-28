import type { Lang } from './index';

/** Strings for the consent banner and the gated Steam widget. */
export const CONSENT = {
  en: {
    label: 'Cookie notice',
    title: 'Cookies and external content',
    text: 'The site only stores what it needs to work: this choice and the settings you pick yourself. Optionally, it can load external content from Steam, which sends data to Valve. You decide. Your choice is saved on this device for 12 months, and you can change it at any time.',
    acceptAll: 'Accept all',
    necessaryOnly: 'Only necessary',
    settings: 'Settings',
    save: 'Save selection',
    privacy: 'Privacy policy',
    groupLabel: 'Categories',
    catNecessary: 'Necessary',
    catNecessaryText: 'Always on. Stores only this consent choice and the settings you pick yourself (reduced motion, hidden notice). Nothing is sent to us or anyone else.',
    catExternal: 'External content (Steam)',
    catExternalText: 'Loads the Steam wishlist widget from store.steampowered.com. Valve receives your IP address and may set cookies. Off until you turn it on.',
    alwaysOn: 'always on',
    open: 'Cookie settings',
  },
  de: {
    label: 'Cookie-Hinweis',
    title: 'Cookies und externe Inhalte',
    text: 'Die Website speichert nur, was sie zum Funktionieren braucht: diese Auswahl und die Einstellungen, die du selbst triffst. Optional kann sie externe Inhalte von Steam laden, wobei Daten an Valve übertragen werden. Du entscheidest. Deine Auswahl wird 12 Monate auf diesem Gerät gespeichert und lässt sich jederzeit ändern.',
    acceptAll: 'Alle akzeptieren',
    necessaryOnly: 'Nur notwendige',
    settings: 'Einstellungen',
    save: 'Auswahl speichern',
    privacy: 'Datenschutzerklärung',
    groupLabel: 'Kategorien',
    catNecessary: 'Notwendig',
    catNecessaryText: 'Immer an. Speichert nur diese Einwilligungsauswahl und die Einstellungen, die du selbst triffst (reduzierte Bewegung, ausgeblendeter Hinweis). Es wird nichts an uns oder andere gesendet.',
    catExternal: 'Externe Inhalte (Steam)',
    catExternalText: 'Lädt das Steam-Wunschlisten-Widget von store.steampowered.com. Valve erhält deine IP-Adresse und kann Cookies setzen. Aus, bis du es einschaltest.',
    alwaysOn: 'immer an',
    open: 'Cookie-Einstellungen',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export const WIDGET = {
  en: {
    title: 'Steam wishlist widget',
    text: 'Load the Steam widget (data is transferred to Valve/Steam). Your IP address and the address of this page reach Valve, and Steam may set cookies.',
    load: 'Load Steam widget',
    link: 'Or use the normal link: Wishlist on Steam',
    frameTitle: 'Steam wishlist widget for SpareForge',
    remove: 'Remove widget',
    allowed: 'You allowed external content from Steam.',
    change: 'Cookie settings',
    privacy: 'Privacy policy',
  },
  de: {
    title: 'Steam-Wunschlisten-Widget',
    text: 'Steam-Widget laden (Daten werden an Valve/Steam übertragen). Deine IP-Adresse und die Adresse dieser Seite gehen dabei an Valve, und Steam kann Cookies setzen.',
    load: 'Steam-Widget laden',
    link: 'Oder nutze den normalen Link: Auf die Steam-Wunschliste',
    frameTitle: 'Steam-Wunschlisten-Widget für SpareForge',
    remove: 'Widget entfernen',
    allowed: 'Du hast externe Inhalte von Steam erlaubt.',
    change: 'Cookie-Einstellungen',
    privacy: 'Datenschutzerklärung',
  },
} as const satisfies Record<Lang, Record<string, string>>;
