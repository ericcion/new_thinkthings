/* Behaviour for version 2. One script, run once per page: pages change by ordinary navigation. */

import { initBrief } from '@shared/scripts/brief';

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* --- Pasting ------------------------------------------------------------
   Each sheet holds at the top of the window while the next one slides over it. A sheet taller than
   the window has to scroll to its end before it is covered, so its sticky offset comes from its
   measured height (--h). Under reduced motion nothing sticks. */
function initPaste() {
  const wall = document.querySelector<HTMLElement>('[data-wall]');
  if (!wall) return;
  const sheets = Array.from(wall.querySelectorAll<HTMLElement>(':scope > [data-sheet], :scope > main > [data-sheet]'));

  const sizes = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const sheet = entry.target as HTMLElement;
      sheet.style.setProperty('--h', `${sheet.offsetHeight}px`);
    }
  });
  sheets.forEach((sheet) => sizes.observe(sheet));

  const set = () => wall.toggleAttribute('data-paste', !reduce.matches);
  set();
  reduce.addEventListener('change', set);

  const pasting = () => wall.hasAttribute('data-paste');

  /* Where a sheet starts in the document, whatever is stuck right now: the heights of the sheets
     before it, each with the moment it is given before the next one covers it. */
  const startOf = (sheet: HTMLElement) => {
    let y = wall.getBoundingClientRect().top + window.scrollY;
    for (const s of sheets) {
      if (s === sheet) break;
      y += s.offsetHeight + (parseFloat(getComputedStyle(s).marginBottom) || 0);
    }
    return y;
  };

  /* Brings something inside a sheet into view when later sheets are pasted over it:
     the window scrolls to where that sheet is the one on top. */
  const reveal = (target: HTMLElement) => {
    if (!pasting()) return false;
    const sheet = target.closest<HTMLElement>('[data-sheet]');
    if (!sheet || !sheets.includes(sheet) || sheet.hasAttribute('data-loose')) return false;
    const next = sheets[sheets.indexOf(sheet) + 1];
    const box = target.getBoundingClientRect();
    const covered = next ? box.bottom > next.getBoundingClientRect().top : false;
    if (!covered) return false;

    const view = window.innerHeight;
    const start = startOf(sheet);
    const within = box.top - sheet.getBoundingClientRect().top;
    /* The last position at which nothing covers this sheet, and one that leaves air above the target. */
    const last = start + Math.max(0, sheet.offsetHeight - view);
    const top = Math.min(last, Math.max(start, start + within - view * 0.3));
    window.scrollTo({ top, behavior: 'auto' });
    return true;
  };

  document.addEventListener('focusin', (event) => {
    const target = event.target as HTMLElement;
    if (target.closest('[data-index]') || target.closest('[data-index-toggle]')) return;
    reveal(target);
  });

  /* A link to a part of this page goes to where that sheet starts, not to where it is stuck. */
  const jump = (hash: string, focus: boolean) => {
    if (!pasting() || hash.length < 2) return false;
    let target: HTMLElement | null = null;
    try {
      target = document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      return false;
    }
    const sheet = target?.closest<HTMLElement>('[data-sheet]');
    if (!target || !sheet || !sheets.includes(sheet)) return false;
    const within = target === sheet ? 0 : target.getBoundingClientRect().top - sheet.getBoundingClientRect().top;
    const last = startOf(sheet) + Math.max(0, sheet.offsetHeight - window.innerHeight);
    window.scrollTo({ top: Math.min(startOf(sheet) + within, Math.max(last, startOf(sheet))), behavior: 'auto' });
    if (focus) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
    return true;
  };

  document.addEventListener('click', (event) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const url = new URL(link.href);
    if (url.pathname !== window.location.pathname || url.search !== window.location.search) return;
    if (jump(url.hash, true)) {
      event.preventDefault();
      history.pushState(null, '', url.hash);
    }
  });
  window.addEventListener('hashchange', () => jump(window.location.hash, false));
  /* Arriving with a hash: wait for the sheets to be measured. */
  if (window.location.hash) requestAnimationFrame(() => requestAnimationFrame(() => jump(window.location.hash, false)));
}

/* --- The index ------------------------------------------------------------
   Every sheet carries a label in its top right corner that drops the index over the page. The label of the
   first sheet is the one in the tab order; the others are there for a hand or a pointer, wherever it is. */
function initIndex() {
  const panel = document.querySelector<HTMLElement>('[data-index]');
  const shut = panel?.querySelector<HTMLButtonElement>('[data-index-close]');
  if (!panel || !shut) return;

  const sheets = Array.from(document.querySelectorAll<HTMLElement>('[data-wall] [data-sheet]'));
  const labels = sheets.map((sheet, i) => {
    const label = document.createElement('button');
    label.type = 'button';
    label.className = 'index-btn';
    label.textContent = 'Index';
    label.setAttribute('aria-haspopup', 'dialog');
    label.setAttribute('aria-expanded', 'false');
    label.setAttribute('aria-controls', 'index');
    label.setAttribute('data-index-toggle', '');
    /* One label is enough for a keyboard or a screen reader: the first. The rest are the same control
       repeated for the eye and the hand, sheet after sheet. */
    if (i > 0) {
      label.tabIndex = -1;
      label.setAttribute('aria-hidden', 'true');
    }
    sheet.append(label);
    return label;
  });

  const focusable = () =>
    Array.from(panel.querySelectorAll<HTMLElement>('a[href], button')).filter((el) => el.getClientRects().length > 0);

  let closing = 0;
  let opener: HTMLElement | null = null;
  const isOpen = () => panel.hasAttribute('data-open');

  const open = (from: HTMLElement) => {
    window.clearTimeout(closing);
    opener = from;
    panel.hidden = false;
    /* The sheet starts above the window; the next frame lets it drop. */
    void panel.offsetHeight;
    panel.toggleAttribute('data-open', true);
    labels.forEach((label) => label.setAttribute('aria-expanded', 'true'));
    root.toggleAttribute('data-index-open', true);
    const current = panel.querySelector<HTMLElement>('nav a[aria-current="page"]') ?? panel.querySelector<HTMLElement>('nav a');
    current?.focus({ preventScroll: true });
  };

  const close = (returnFocus = true) => {
    if (!isOpen()) return;
    panel.removeAttribute('data-open');
    labels.forEach((label) => label.setAttribute('aria-expanded', 'false'));
    root.removeAttribute('data-index-open');
    const wait = reduce.matches ? 0 : 380;
    closing = window.setTimeout(() => {
      panel.hidden = true;
    }, wait);
    if (returnFocus) opener?.focus({ preventScroll: true });
  };

  labels.forEach((label) => label.addEventListener('click', () => open(label)));
  shut.addEventListener('click', () => close());

  document.addEventListener('keydown', (event) => {
    if (!isOpen()) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    /* Focus stays on the sheet while it is down. */
    const items = focusable();
    const at = items.indexOf(document.activeElement as HTMLElement);
    const to = event.shiftKey ? (at <= 0 ? items.length - 1 : at - 1) : at === items.length - 1 ? 0 : at + 1;
    event.preventDefault();
    items[to]?.focus();
  });

  /* A link to a part of the page that is already open closes the sheet as it goes. */
  panel.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a[href]')) close(false);
  });
}

/* --- Colour without a pointer ---------------------------------------------
   Where there is no hover, a printed photograph comes back in full colour while it stands in the middle of
   the window, and goes back to its ink when it leaves. Ink changes at once, so there is nothing to reduce. */
function initLit() {
  if (!window.matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return;
  const reading = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.target.toggleAttribute('data-lit', entry.isIntersecting)),
    { rootMargin: '-38% 0px -38% 0px' },
  );
  document.querySelectorAll('[data-wall] .print').forEach((print) => reading.observe(print));
}

initPaste();
initIndex();
initLit();
initBrief();
