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

/* --- The index ------------------------------------------------------------ */
function initIndex() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-index-toggle]');
  const panel = document.querySelector<HTMLElement>('[data-index]');
  const label = document.querySelector<HTMLElement>('[data-index-label]');
  if (!toggle || !panel || !label) return;

  /* On a wide sheet the label is only due once the top line is covered or gone. */
  const top = document.querySelector<HTMLElement>('[data-top]');
  const first = top?.closest<HTMLElement>('[data-sheet]');
  /* The sheet after the first may be the imprint, which stands outside the main element. */
  const all = Array.from(document.querySelectorAll<HTMLElement>('[data-wall] [data-sheet]'));
  const second = first ? all[all.indexOf(first) + 1] : null;
  const due = () => {
    if (!top || !second) return root.toggleAttribute('data-index-due', true);
    const line = top.getBoundingClientRect();
    const covered = second.getBoundingClientRect().top < line.bottom;
    root.toggleAttribute('data-index-due', covered || line.bottom < 0);
  };
  due();
  window.addEventListener('scroll', due, { passive: true });
  window.addEventListener('resize', due);

  const focusable = () =>
    [toggle, ...Array.from(panel.querySelectorAll<HTMLElement>('a[href], button'))].filter((el) => el.getClientRects().length > 0);

  let closing = 0;
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  const open = () => {
    window.clearTimeout(closing);
    panel.hidden = false;
    /* The sheet starts above the window; the next frame lets it drop. */
    void panel.offsetHeight;
    panel.toggleAttribute('data-open', true);
    toggle.setAttribute('aria-expanded', 'true');
    label.textContent = 'Close';
    root.toggleAttribute('data-index-open', true);
    const current = panel.querySelector<HTMLElement>('nav a[aria-current="page"]') ?? panel.querySelector<HTMLElement>('nav a');
    current?.focus({ preventScroll: true });
  };

  const close = (returnFocus = true) => {
    if (!isOpen()) return;
    panel.removeAttribute('data-open');
    toggle.setAttribute('aria-expanded', 'false');
    label.textContent = 'Index';
    root.removeAttribute('data-index-open');
    const wait = reduce.matches ? 0 : 380;
    closing = window.setTimeout(() => {
      panel.hidden = true;
    }, wait);
    if (returnFocus) toggle.focus({ preventScroll: true });
    due();
  };

  toggle.addEventListener('click', () => (isOpen() ? close() : open()));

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

initPaste();
initIndex();
initBrief();
