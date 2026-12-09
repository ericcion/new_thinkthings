/* Behaviour for version 3. Every page loads whole, so this runs once per page. */

import { initBrief } from '@shared/scripts/brief';

const root = document.documentElement;
const keys = ['policy', 'eu', 'brand', 'local'];

function initMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!toggle || !menu) return;

  const set = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.toggleAttribute('data-open', open);
  };

  toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      set(false);
      toggle.focus();
    }
  });
}

/* The key. Pressing an entry lights that series on every figure of the page and filters the portfolio.
   The choice follows the visitor from page to page until they press "All" or the same entry again. */
function initKey() {
  const bar = document.querySelector<HTMLElement>('[data-key-bar]');
  if (!bar) {
    /* A page without the key shows everything. */
    delete root.dataset.key;
    return;
  }

  const chips = Array.from(bar.querySelectorAll<HTMLButtonElement>('[data-key-chip]'));
  for (const chip of chips) chip.disabled = false;
  const status = bar.querySelector<HTMLElement>('[data-key-status]');
  const total = bar.dataset.total ?? '';
  const local = document.querySelectorAll<HTMLElement>('[data-key-count]');

  const show = (id: string, announce: boolean) => {
    if (id) root.dataset.key = id;
    else delete root.dataset.key;
    for (const chip of chips) chip.setAttribute('aria-pressed', String((chip.dataset.keyChip ?? '') === id));

    const on = chips.find((chip) => chip.dataset.keyChip === id && id);
    const text = on
      ? `${on.dataset.name}: ${on.dataset.count} of the ${total} in the portfolio.`
      : `All ${total} clients and projects.`;
    if (announce && status) status.textContent = text;
    for (const el of local) el.textContent = on ? `Showing ${on.dataset.count} of ${total}: ${on.dataset.name}.` : '';
    for (const el of document.querySelectorAll<HTMLElement>('[data-key-reset]')) el.hidden = !on;
    document.dispatchEvent(new CustomEvent('tt:key', { detail: id }));
  };

  const set = (id: string) => {
    try {
      if (id) sessionStorage.setItem('tt-key', id);
      else sessionStorage.removeItem('tt-key');
    } catch {
      /* Private modes may refuse storage; the key still works on this page. */
    }
    show(id, true);
  };

  for (const chip of chips) {
    chip.addEventListener('click', () => {
      const id = chip.dataset.keyChip ?? '';
      set(root.dataset.key === id ? '' : id);
    });
  }
  for (const reset of document.querySelectorAll<HTMLElement>('[data-key-reset]')) {
    reset.addEventListener('click', () => set(''));
  }

  const stored = root.dataset.key ?? '';
  show(keys.includes(stored) ? stored : '', false);

  /* A link to a group the key is hiding wins over the key: release it, then go there. */
  const reveal = () => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    const group = target?.closest<HTMLElement>('[data-filter]');
    if (!target || !group || !root.dataset.key || group.dataset.filter === root.dataset.key) return;
    set('');
    target.scrollIntoView();
  };
  reveal();
  window.addEventListener('hashchange', reveal);
}

/* Plotting. A figure draws itself once, the first time it comes into view. */
function initPlot() {
  const figures = Array.from(document.querySelectorAll<HTMLElement>('[data-figure]'));
  if (!root.classList.contains('plot') || !('IntersectionObserver' in window)) {
    for (const figure of figures) figure.setAttribute('data-drawn', '');
    return;
  }
  root.setAttribute('data-plot-live', '');
  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-drawn', '');
        seen.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  );
  for (const figure of figures) seen.observe(figure);
}

/* Reading a mark. Pointing at a row of a chart, or focusing it, draws a guide from the end of its mark
   to the axis and flags the exact value there. The value is always in the row's own text as well. */
function initGuides() {
  for (const chart of document.querySelectorAll<HTMLElement>('[data-chart]')) {
    const plot = chart.querySelector<HTMLElement>('[data-plot]');
    const axis = chart.querySelector<HTMLElement>('[data-axis]');
    const frame = plot?.offsetParent as HTMLElement | null;
    if (!plot || !axis || !frame) continue;

    const guide = document.createElement('div');
    guide.className = 'guide';
    guide.hidden = true;
    guide.setAttribute('aria-hidden', 'true');
    guide.dataset.axisAt = axis.dataset.axis ?? 'top';
    const flag = document.createElement('span');
    flag.className = 'guide__flag';
    guide.append(flag);
    chart.style.position = 'relative';
    chart.append(guide);
    const ticks = Array.from(chart.querySelectorAll<HTMLElement>('[data-ticks] > *'));

    const read = (mark: HTMLElement) => {
      const at = Number(mark.dataset.at);
      if (!Number.isFinite(at)) return;
      const box = chart.getBoundingClientRect();
      const area = plot.getBoundingClientRect();
      const line = axis.getBoundingClientRect();
      const bar = (mark.querySelector<HTMLElement>('[data-mark-fill]') ?? mark).getBoundingClientRect();
      const middle = bar.top + bar.height / 2;
      const top = guide.dataset.axisAt === 'top' ? line.bottom : middle;
      const bottom = guide.dataset.axisAt === 'top' ? middle : line.top;
      guide.style.left = `${area.left - box.left + area.width * at}px`;
      guide.style.top = `${top - box.top}px`;
      guide.style.height = `${Math.max(0, bottom - top)}px`;
      flag.textContent = mark.dataset.flag ?? '';
      guide.hidden = false;
      /* The flag takes the place of any axis label it would otherwise half cover. */
      const over = flag.getBoundingClientRect();
      for (const tick of ticks) {
        const label = tick.getBoundingClientRect();
        const under = label.right > over.left - 4 && label.left < over.right + 4 && label.bottom > over.top && label.top < over.bottom;
        tick.style.visibility = under ? 'hidden' : '';
      }
    };
    const clear = () => {
      guide.hidden = true;
      for (const tick of ticks) tick.style.visibility = '';
    };

    for (const mark of chart.querySelectorAll<HTMLElement>('[data-mark][data-at]')) {
      mark.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'touch') read(mark);
      });
      mark.addEventListener('pointerleave', () => {
        if (document.activeElement === mark && mark.matches(':focus-visible')) read(mark);
        else clear();
      });
      mark.addEventListener('focus', () => {
        if (mark.matches(':focus-visible')) read(mark);
      });
      mark.addEventListener('blur', clear);
    }
    window.addEventListener('resize', clear);
  }
}

/* Reading a square of the unit chart: the panel beside the chart shows what it stands for. */
function initUnits() {
  for (const chart of document.querySelectorAll<HTMLElement>('[data-units]')) {
    const panel = chart.querySelector<HTMLElement>('[data-reading]');
    const image = chart.querySelector<HTMLImageElement>('[data-reading-img]');
    const client = chart.querySelector<HTMLElement>('[data-reading-client]');
    const kind = chart.querySelector<HTMLElement>('[data-reading-kind]');
    const swatch = chart.querySelector<HTMLElement>('[data-reading-sw]');
    if (!panel || !image || !client || !kind) continue;

    /* The panel opens on the first plate, so it is never empty. */
    let current = chart.querySelector<HTMLElement>('[data-unit][data-reading-on]');
    const read = (unit: HTMLElement) => {
      if (current === unit) return;
      current?.removeAttribute('data-reading-on');
      current = unit;
      unit.setAttribute('data-reading-on', '');
      const src = unit.dataset.thumb ?? '';
      if (image.getAttribute('src') !== src) image.src = src;
      client.textContent = `${unit.querySelector('.umark__n')?.textContent ?? ''}  ${unit.dataset.client ?? ''}`;
      kind.textContent = unit.dataset.kind ?? '';
      if (swatch) swatch.style.background = getComputedStyle(unit).backgroundColor;
    };

    for (const unit of chart.querySelectorAll<HTMLElement>('[data-unit]')) {
      unit.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'touch') read(unit);
      });
      unit.addEventListener('focus', () => read(unit));
    }

    /* The panel never reads a square the key has put out: it moves to the first one still lit. */
    const follow = (id: string) => {
      if (!id || current?.closest<HTMLElement>('[data-series]')?.dataset.series === id) return;
      const first = chart.querySelector<HTMLElement>(`[data-series="${CSS.escape(id)}"] [data-unit]`);
      if (first) read(first);
    };
    follow(root.dataset.key ?? '');
    document.addEventListener('tt:key', (event) => follow((event as CustomEvent<string>).detail));
  }
}

initMenu();
initKey();
initPlot();
initGuides();
initUnits();
initBrief();
