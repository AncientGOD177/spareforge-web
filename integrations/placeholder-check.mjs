// Build guard. Fails `astro build` when shipped HTML still contains an owner placeholder
// or anything that looks like a public game download. Both must never reach spareforge.net.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PLACEHOLDERS = [/\[OWNER TO PROVIDE[^\]]*\]/i, /FEHLT\s*\]/, /\[HAUSNUMMER/i, /\[contact email\]/i, /\[Country\]/];
// No build files and no visible link to itch.io at all (the itch page is key-only). The itch URL may only
// appear inside JSON-LD (`sameAs`), which is not a link a visitor can follow.
const DOWNLOADS = [/href="[^"]+\.(zip|exe|pck|msi)"/i, /href="[^"]*itch\.io[^"]*"/i, /src="[^"]*itch\.io[^"]*"/i];

// Nothing may reach Steam (or any iframe) without consent: the built HTML must contain no iframe and no
// src/href/preload pointing at steampowered.com other than plain <a href> links. The widget URL only lives in data-src.
const EMBEDS = [/<iframe\b/i, /\ssrc="https?:\/\/[^"]*steampowered[^"]*"/i, /<link\b[^>]*rel="(?:preload|prefetch|preconnect|dns-prefetch|modulepreload)"[^>]*steampowered/i, /<link\b[^>]*steampowered[^>]*rel="(?:preload|prefetch|preconnect|dns-prefetch|modulepreload)"/i];

// The contact form talks to web3forms only via fetch after explicit consent. No connection may be prepared or opened by the
// HTML itself: no preload/prefetch/preconnect link and no external script from web3forms. The endpoint may appear as plain
// text (data-endpoint, CSP connect-src).
const FORM_EMBEDS = [/<link\b[^>]*web3forms[^>]*>/i, /<script\b[^>]*\ssrc="[^"]*web3forms[^"]*"/i, /<form\b[^>]*\saction="[^"]*web3forms[^"]*"/i, /<(?:img|iframe)\b[^>]*\ssrc="[^"]*web3forms[^"]*"/i];

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(p);
    else if (entry.name.endsWith('.html')) yield p;
  }
}

export default function placeholderCheck() {
  return {
    name: 'spareforge-placeholder-check',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const problems = [];
        for await (const file of htmlFiles(root)) {
          const html = await readFile(file, 'utf8');
          for (const re of [...PLACEHOLDERS, ...DOWNLOADS, ...EMBEDS, ...FORM_EMBEDS]) {
            const m = html.match(re);
            if (m) problems.push(`${file.slice(root.length)}: ${m[0]}`);
          }
        }
        if (problems.length) {
          throw new Error(`Release blocked, fix these first:\n  ${problems.join('\n  ')}`);
        }
        logger.info('No owner placeholders, no download links and no pre-consent embeds, no web3forms preconnect/script in the build.');
      },
    },
  };
}
