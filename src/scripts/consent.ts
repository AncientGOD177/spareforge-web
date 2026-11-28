// Consent banner and gated Steam widget. No framework; without JS the banner stays hidden and no widget loads.
import { readConsent, writeConsent, steamAllowed } from '../lib/consent';

const root = document.documentElement;
const banner = document.querySelector<HTMLElement>('[data-consent]');

/* ---------- Banner ---------- */
if (banner) {
  const title = banner.querySelector<HTMLElement>('[data-consent-title]')!;
  const panel = banner.querySelector<HTMLElement>('[data-consent-panel]')!;
  const steamBox = banner.querySelector<HTMLInputElement>('[data-consent-steam]')!;
  const settingsBtn = banner.querySelector<HTMLButtonElement>('[data-consent-settings]')!;
  let opener: HTMLElement | null = null;

  const setPanel = (open: boolean) => {
    panel.hidden = !open;
    settingsBtn.setAttribute('aria-expanded', String(open));
    pad();
  };
  // Keep the end of the page reachable behind the fixed banner.
  const pad = () => root.style.setProperty('--consent-h', banner.hidden ? '0px' : `${banner.offsetHeight}px`);
  new ResizeObserver(pad).observe(banner);

  const show = (fromUser: boolean) => {
    steamBox.checked = steamAllowed(); // never preselected: reflects the saved choice only
    banner.hidden = false;
    root.classList.add('has-consent');
    if (fromUser) {
      setPanel(true);
      title.focus({ preventScroll: true });
    } else {
      setPanel(false);
    }
    pad();
  };
  const hide = () => {
    banner.hidden = true;
    root.classList.remove('has-consent');
    pad();
    // Return focus to where the visitor came from; for the first-visit banner, to the page content.
    const target = opener && document.contains(opener) ? opener : document.getElementById('main');
    target?.focus({ preventScroll: true });
    opener = null;
  };
  const choose = (steam: boolean) => { writeConsent(steam); hide(); };

  banner.querySelector('[data-consent-accept]')?.addEventListener('click', () => choose(true));
  banner.querySelector('[data-consent-reject]')?.addEventListener('click', () => choose(false));
  settingsBtn.addEventListener('click', () => setPanel(panel.hidden));
  panel.addEventListener('submit', (e) => { e.preventDefault(); choose(steamBox.checked); });
  // Esc closes the banner only when it was opened on purpose, i.e. a choice already exists.
  banner.addEventListener('keydown', (e) => { if (e.key === 'Escape' && readConsent()) hide(); });

  document.addEventListener('click', (e) => {
    const t = (e.target as Element).closest<HTMLElement>('[data-consent-open]');
    if (!t) return;
    opener = t;
    show(true);
  });

  if (!readConsent()) show(false);
}

/* ---------- Steam widget (iframe only ever created after consent or one explicit click) ---------- */
const widgets = [...document.querySelectorAll<HTMLElement>('[data-steam-widget]')];

function load(w: HTMLElement, viaClick: boolean) {
  const frame = w.querySelector<HTMLElement>('[data-steam-frame]')!;
  if (!frame.querySelector('iframe')) {
    const f = document.createElement('iframe');
    f.title = w.dataset.title ?? 'Steam';
    f.width = '646';
    f.height = '190';
    f.loading = 'lazy';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.src = w.dataset.src!;
    frame.append(f);
  }
  w.querySelector<HTMLElement>('[data-steam-gate]')!.hidden = true;
  w.querySelector<HTMLElement>('[data-steam-live]')!.hidden = false;
  w.querySelector<HTMLElement>('[data-steam-note-global]')!.hidden = viaClick;
  w.querySelector<HTMLElement>('[data-steam-remove]')!.hidden = !viaClick;
}

function unload(w: HTMLElement) {
  w.querySelector('[data-steam-frame] iframe')?.remove();
  w.querySelector<HTMLElement>('[data-steam-live]')!.hidden = true;
  w.querySelector<HTMLElement>('[data-steam-gate]')!.hidden = false;
}

function sync() {
  for (const w of widgets) {
    if (steamAllowed()) load(w, false);
    else if (w.dataset.once === '1') load(w, true);
    else unload(w);
  }
}

widgets.forEach((w) => {
  const loadEl = w.querySelector<HTMLElement>('[data-steam-load]');
  if (loadEl) loadEl.hidden = false; // JS available: offer the button
  const jsEl = w.querySelector<HTMLElement>('[data-steam-js]');
  if (jsEl) jsEl.hidden = false;
  w.querySelector('[data-steam-load]')?.addEventListener('click', () => {
    w.dataset.once = '1'; // this page view only, nothing is stored
    load(w, true);
    w.querySelector<HTMLElement>('[data-steam-frame]')?.focus({ preventScroll: true });
  });
  w.querySelector('[data-steam-remove]')?.addEventListener('click', () => {
    delete w.dataset.once;
    unload(w);
    w.querySelector<HTMLElement>('[data-steam-load]')?.focus({ preventScroll: true });
  });
});
// A saved choice (accept or withdraw) always wins over earlier single clicks.
window.addEventListener('sf:consent', () => { widgets.forEach((w) => delete w.dataset.once); sync(); });
sync();
