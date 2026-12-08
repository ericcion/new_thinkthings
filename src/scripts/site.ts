/* Behaviour for the whole site. Runs on first load and after every view transition. */

const mail = 'hola@thinkthings.es';

/* Global listeners are torn down before each page's init, so view transitions never stack them. */
let page = new AbortController();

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
  }, { signal: page.signal });
}

/* The shelf: one book is always out. Pull another and it takes its place. */
function initShelf() {
  const shelf = document.querySelector<HTMLElement>('[data-shelf]');
  if (!shelf) return;

  const books = Array.from(shelf.querySelectorAll<HTMLElement>('.book'));
  const spineOf = (book: HTMLElement) => book.querySelector<HTMLButtonElement>('.spine')!;
  const coverOf = (book: HTMLElement) => book.querySelector<HTMLElement>('.cover')!;
  const visible = () => books.filter((book) => book.offsetParent !== null);

  const innerOf = (book: HTMLElement) => book.querySelector<HTMLElement>('.cover-inner')!;
  const stacked = () => getComputedStyle(shelf).flexDirection === 'column';

  /* How wide the target's cover will be once it is out: the shelf, less every spine, the gaps, and the leaning book's room. */
  const coverWidth = (target: HTMLElement) => {
    const row = visible();
    const gap = parseFloat(getComputedStyle(shelf).columnGap) || 0;
    const spines = row.reduce((sum, book) => sum + book.querySelector<HTMLElement>('.spine-h')!.offsetWidth, 0);
    const leaning = row.find((book) => book.classList.contains('lean') && book !== target);
    const run = leaning ? (parseFloat(getComputedStyle(leaning).getPropertyValue('--run')) * shelf.clientHeight) / 100 : 0;
    return shelf.clientWidth - spines - gap * (row.length - 1) - run;
  };

  let pinned = 0;
  const open = (target: HTMLElement) => {
    const current = books.find((book) => book.hasAttribute('data-open'));
    window.clearTimeout(pinned);
    for (const book of books) book.style.removeProperty('--cover-w');
    /* Pin both covers at their resting widths for the length of the move, then let them go fluid again. */
    if (current && current !== target && !stacked() && target.offsetParent !== null) {
      if (current.offsetParent !== null) current.style.setProperty('--cover-w', `${innerOf(current).offsetWidth}px`);
      target.style.setProperty('--cover-w', `${Math.max(coverWidth(target), 0)}px`);
      pinned = window.setTimeout(() => {
        for (const book of books) book.style.removeProperty('--cover-w');
      }, 900);
    }
    for (const book of books) {
      const on = book === target;
      book.toggleAttribute('data-open', on);
      spineOf(book).setAttribute('aria-expanded', String(on));
      coverOf(book).inert = !on;
    }
  };
  page.signal.addEventListener('abort', () => window.clearTimeout(pinned));

  for (const book of books) {
    const spine = spineOf(book);
    spine.addEventListener('click', () => open(book));
    spine.addEventListener('keydown', (event) => {
      const row = visible();
      const at = row.indexOf(book);
      const flat = stacked();
      const next = flat ? 'ArrowDown' : 'ArrowRight';
      const prev = flat ? 'ArrowUp' : 'ArrowLeft';
      let to = -1;
      if (event.key === next) to = Math.min(at + 1, row.length - 1);
      else if (event.key === prev) to = Math.max(at - 1, 0);
      else if (event.key === 'Home') to = 0;
      else if (event.key === 'End') to = row.length - 1;
      if (to < 0) return;
      event.preventDefault();
      spineOf(row[to]).focus();
    });
  }

  /* The entrance plays once. Left running, it would replay whenever the shelf changes size. */
  const settled = () => shelf.setAttribute('data-settled', '');
  books[books.length - 1].addEventListener('animationend', settled, { once: true });
  const landed = window.setTimeout(settled, 1600);
  page.signal.addEventListener('abort', () => window.clearTimeout(landed));

  /* If the open book drops off a narrower shelf, bring the default one out. */
  const fallback = books.find((book) => book.hasAttribute('data-default')) ?? books[0];
  let frame = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const current = books.find((book) => book.hasAttribute('data-open'));
      if (!current || current.offsetParent === null) open(fallback);
    });
  }, { signal: page.signal });
}

/* The order slip: composes an email with the brief. No data leaves the browser. */
function initSlip() {
  const form = document.querySelector<HTMLFormElement>('[data-slip]');
  if (!form) return;

  const status = form.querySelector<HTMLElement>('[data-slip-status]');
  const brief = form.querySelector<HTMLElement>('[data-slip-brief]');
  const sheet = form.querySelector<HTMLElement>('[data-slip-sheet]');
  const copied = form.querySelector<HTMLElement>('[data-slip-copied]');
  const params = new URLSearchParams(window.location.search);

  /* The written brief stays on the page, so it survives a mail app that never opens. */
  form.querySelector<HTMLButtonElement>('[data-slip-copy]')?.addEventListener('click', async () => {
    if (!sheet || !copied) return;
    const text = sheet.textContent ?? '';
    let done = false;
    try {
      await navigator.clipboard.writeText(text);
      done = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(sheet);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      done = document.execCommand('copy');
    }
    copied.textContent = done ? 'Copied. Paste it into an email to us.' : 'Select the text above and copy it by hand.';
  });

  const need = params.get('need');
  if (need) {
    const radio = form.querySelector<HTMLInputElement>(`input[name="need"][value="${CSS.escape(need)}"]`);
    if (radio) radio.checked = true;
  }
  const when = params.get('when');
  if (when) {
    const select = form.querySelector<HTMLSelectElement>('select[name="when"]');
    if (select && Array.from(select.options).some((o) => o.value === when)) select.value = when;
  }

  const fieldError = (name: string, message: string) => {
    const el = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    const input = form.querySelector<HTMLElement>(`[name="${name}"]`);
    if (el) el.textContent = message;
    if (input) {
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
    return input;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? '').trim();

    let firstBad: HTMLElement | null = null;
    const check = (name: string, message: string, ok: boolean) => {
      const input = fieldError(name, ok ? '' : message);
      if (!ok && !firstBad) firstBad = input;
    };

    /* Checked in the order the fields appear, so focus lands on the first one to fix. */
    let missing = 0;
    const required: [string, string][] = [
      ['organisation', 'Add the organisation the publication is for.'],
      ['name', 'Add your name so we know who to answer.'],
    ];
    for (const [name, message] of required) {
      const ok = value(name).length > 1;
      if (!ok) missing += 1;
      check(name, message, ok);
    }

    if (firstBad) {
      (firstBad as HTMLElement).focus();
      if (brief) brief.hidden = true;
      if (status) {
        status.dataset.state = 'error';
        status.textContent =
          missing > 1 ? 'Two things are missing. They are marked above.' : 'One thing is missing. It is marked above.';
      }
      return;
    }

    const needLabel =
      form.querySelector<HTMLInputElement>('input[name="need"]:checked')?.dataset.label ?? 'Not sure yet';
    const whenSelect = form.querySelector<HTMLSelectElement>('select[name="when"]');
    const whenLabel = whenSelect?.selectedOptions[0]?.textContent?.trim() ?? '';

    const facts = [
      `We need: ${needLabel}`,
      `Organisation: ${value('organisation')}`,
      value('document') && `Document: ${value('document')}`,
      value('pages') && `Pages, roughly: ${value('pages')}`,
      whenLabel && `Published: ${whenLabel}`,
    ].filter(Boolean);
    const blocks = ['Hello Think Things,', facts.join('\n'), value('notes'), value('name')].filter(Boolean);

    const subject = `Brief: ${needLabel}, ${value('organisation')}`;
    const body = blocks.join('\n\n');
    const href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;

    if (sheet && brief && copied) {
      sheet.textContent = `To: ${mail}\nSubject: ${subject}\n\n${body}`;
      copied.textContent = '';
      brief.hidden = false;
    }
    if (status) {
      status.dataset.state = 'sent';
      status.textContent = `Your email app should now be open with the brief written out. If nothing opened, copy it from below and send it to ${mail}.`;
    }
  });

  form.addEventListener('input', (event) => {
    const target = event.target as HTMLInputElement;
    if (target.name && target.getAttribute('aria-invalid')) fieldError(target.name, '');
  });
}

function init() {
  page.abort();
  page = new AbortController();
  document.documentElement.classList.add('js');
  initMenu();
  initShelf();
  initSlip();
}

document.addEventListener('astro:after-swap', () => document.documentElement.classList.add('js'));
document.addEventListener('astro:page-load', init);
