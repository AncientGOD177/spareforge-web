import { LANGUAGES } from '../i18n/home';

// The visible FAQ and the FAQPage JSON-LD use the same text, so they always match.
export type QA = { q: string; a: string };

const langs = LANGUAGES.join(', ');

export const FAQ: Record<'en' | 'de', QA[]> = {
  en: [
    { q: 'Where can I get SpareForge?', a: 'SpareForge is coming soon to Steam, and Steam is the only place the game is distributed. Open the Steam store page and add it to your wishlist.' },
    { q: 'Is SpareForge released?', a: 'Not yet. SpareForge is Coming Soon on Steam and in active development. Expect bugs, balance changes and the occasional save reset.' },
    { q: 'How do I join the playtest?', a: 'Open the Steam store page and click "Request Access". Access is not guaranteed.' },
    { q: 'How are updates delivered?', a: 'Through Steam only. Once you have access, the game installs and updates through your Steam library.' },
    { q: 'Where can I report bugs and give feedback?', a: 'On the SpareForge Discord server, where bugs are reported and builds are discussed.' },
    { q: 'Which platforms are supported?', a: 'Windows PC. The game is played with keyboard and mouse, and you can rebind keys and mouse buttons in Options > Controls; controllers are not supported yet.' },
    { q: 'Can I play with friends?', a: 'Yes, in LAN co-op for up to four players on the same home network. Single-player works just as well.' },
    { q: 'Which languages does the game have?', a: `Twelve, switchable live in Options: ${langs}.` },
    { q: 'Will my characters carry over to new versions?', a: 'Normally yes. If a save reset ever becomes necessary during the alpha, it is announced in advance. Back up your saves to be safe.' },
    { q: 'When is the Steam release?', a: 'SpareForge is Coming Soon on Steam. There is no release date yet; add it to your wishlist to follow it.' },
  ],
  de: [
    { q: 'Wo bekomme ich SpareForge?', a: 'SpareForge erscheint bald auf Steam, und Steam ist der einzige Ort, an dem das Spiel verteilt wird. Öffne die Steam-Shopseite und setz es auf deine Wunschliste.' },
    { q: 'Ist SpareForge schon erschienen?', a: 'Noch nicht. SpareForge ist auf Steam „Coming Soon“ und in aktiver Entwicklung. Rechne mit Fehlern, Balance-Änderungen und gelegentlich zurückgesetzten Spielständen.' },
    { q: 'Wie nehme ich am Playtest teil?', a: 'Öffne die Steam-Shopseite und klicke auf „Zugriff anfordern“. Eine Zusage ist nicht garantiert.' },
    { q: 'Wie kommen Updates an?', a: 'Nur über Steam. Sobald du Zugang hast, installiert und aktualisiert sich das Spiel über deine Steam-Bibliothek.' },
    { q: 'Wo melde ich Fehler und gebe Feedback?', a: 'Auf dem SpareForge-Discord-Server, wo Fehler gemeldet und Builds besprochen werden.' },
    { q: 'Welche Plattformen werden unterstützt?', a: 'Windows-PC. Gespielt wird mit Tastatur und Maus, Tasten und Maustasten kannst du unter Optionen > Steuerung frei belegen; Controller werden noch nicht unterstützt.' },
    { q: 'Kann ich mit Freunden spielen?', a: 'Ja, im LAN-Koop mit bis zu vier Spielern im selben Heimnetzwerk. Allein spielen funktioniert genauso gut.' },
    { q: 'Welche Sprachen hat das Spiel?', a: `Zwölf, live umschaltbar in den Optionen: ${langs}.` },
    { q: 'Bleiben meine Charaktere in neuen Versionen erhalten?', a: 'Normalerweise ja. Falls während der Alpha ein Zurücksetzen nötig wird, wird es vorher angekündigt. Sichere zur Sicherheit deine Spielstände.' },
    { q: 'Wann erscheint SpareForge auf Steam?', a: 'SpareForge ist auf Steam „Coming Soon“. Einen Erscheinungstermin gibt es noch nicht; setz es auf die Wunschliste, um es zu verfolgen.' },
  ],
};
