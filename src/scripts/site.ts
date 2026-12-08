/* Behaviour for the whole site. Runs on first load and after every view transition. */

import { FIELD, TAIL, TAIL_OPEN, lowest, scatter } from './scatter';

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

/* The thoughts: small bubbles adrift. The pointer stirs them as it passes, and where it rests one opens. */
function initThoughts() {
  const root = document.querySelector<HTMLElement>('[data-thoughts]');
  const field = root?.querySelector<HTMLElement>('[data-thoughts-field]');
  if (!root || !field) return;

  const pauseButton = document.querySelector<HTMLButtonElement>('[data-thoughts-pause]');
  const pauseLabel = pauseButton?.querySelector<HTMLElement>('[data-thoughts-pause-label]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const signal = page.signal;

  const TAU = Math.PI * 2;
  const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), Math.max(low, high));
  /* A steady, repeatable number between 0 and 1 for thought i, so every visit drifts the same way. */
  const part = (i: number, k: number) => {
    const value = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return value - Math.floor(value);
  };

  const all = Array.from(root.querySelectorAll<HTMLElement>('[data-thought]')).map((el, i) => ({
    el,
    link: el.querySelector<HTMLAnchorElement>('a')!,
    d: parseFloat(el.style.getPropertyValue('--d')),
    /* Four slow waves, each with its own period and start, make the drift. */
    pace: [TAU / (13 + 9 * part(i, 1)), TAU / (7 + 5 * part(i, 2)), TAU / (15 + 8 * part(i, 3)), TAU / (8 + 6 * part(i, 4))],
    start: [TAU * part(i, 5), TAU * part(i, 6), TAU * part(i, 7), TAU * part(i, 8)],
    r: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    homeX: 0,
    homeY: 0,
    toX: 0,
    toY: 0,
    /* 0 at rest, 1 fully open: how much room the others give it. */
    out: 0,
    flip: false,
    placed: false,
    tapped: false,
  }));
  type Thought = (typeof all)[number];

  let bodies: Thought[] = [];
  let width = 0;
  let height = 0;
  let pillW = 0;
  let pillH = 0;
  let sway = 1;
  /* Where the open bubble takes most of the field, the others stay put and it opens over them. */
  let roomy = true;
  /* 0 with nothing open, 1 while a thought is: the others draw back by this much of --recede. */
  let recede = 0;
  let shrink = 0.14;

  let hovered: Thought | null = null;
  let current: Thought | null = null;
  let paused = false;
  let seen = true;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let drift = reduce.matches ? 0 : 1;
  let intent = 0;
  let leaving = 0;
  const pointer = { x: 0, y: 0, vx: 0, vy: 0, on: false, at: 0 };

  const draw = () => {
    for (const b of bodies) b.el.style.translate = `${b.x.toFixed(1)}px ${b.y.toFixed(1)}px`;
  };

  /* How far the open bubble reaches from its round end, and where that end may sit so all of it stays in the field. */
  const reach = () => pillW - pillH;
  const aim = (b: Thought) => {
    const half = pillH / 2;
    const { edge, top, bottom } = FIELD;
    let x = b.flip
      ? clamp(b.x, edge + half + reach(), width - edge - half)
      : clamp(b.x, edge + half, width - edge - half - reach());
    let y = clamp(b.y, top + half, height - bottom - half * (1 + TAIL_OPEN.drop));
    /* It may move to fit, but never out from under a pointer resting on it. */
    if (hovered === b && pointer.on) {
      const inner = pillH * 0.3;
      x = b.flip ? clamp(x, pointer.x - inner, pointer.x + reach() + inner) : clamp(x, pointer.x - reach() - inner, pointer.x + inner);
      /* Over the round end there is less height to move within than over the straight part. */
      const across = pointer.x - x;
      const onEnd = b.flip ? across > 0 : across < 0;
      const inside = (onEnd ? Math.sqrt(Math.max(half * half - across * across, 0)) : half) - 8;
      y = clamp(y, pointer.y - inside, pointer.y + inside);
    }
    b.toX = x;
    b.toY = y;
  };

  const layout = () => {
    width = field.clientWidth;
    height = field.clientHeight;
    bodies = all.filter((b) => b.el.offsetParent !== null);
    if (!bodies.length) return;
    pillW = bodies[0].link.offsetWidth;
    pillH = bodies[0].link.offsetHeight;
    const k = parseFloat(getComputedStyle(root).getPropertyValue('--k')) || 1;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
    sway = k;
    roomy = width >= pillW * 2;
    shrink = 1 - (parseFloat(getComputedStyle(root).getPropertyValue('--recede')) || 1);
    for (const b of bodies) b.r = (b.d * k * rem) / 2;

    const homes = scatter(bodies.map((b) => b.r), width, height, roomy ? pillH : 0);
    bodies.forEach((b, i) => {
      b.homeX = homes[i].x;
      b.homeY = homes[i].y;
      if (!b.placed) {
        b.x = b.homeX;
        b.y = b.homeY;
        b.placed = true;
      }
    });
    if (current) {
      if (bodies.includes(current)) aim(current);
      else close(current);
    }
  };

  /* Two bodies that touch are eased apart. An open one is a bar with round ends, and it does not give way. */
  const girth = (b: Thought) => {
    const rest = b.r * (1 - shrink * recede * (1 - b.out));
    return roomy ? rest + (pillH / 2 - rest) * b.out : rest;
  };
  const free = (b: Thought) => (b === hovered || b === current ? 0 : 1);
  const nearest = (b: Thought, x: number) => {
    const end = b.x + (roomy ? reach() * b.out * (b.flip ? -1 : 1) : 0);
    return clamp(x, Math.min(b.x, end), Math.max(b.x, end));
  };
  const apart = (a: Thought, b: Thought) => {
    const aFree = free(a);
    const bFree = free(b);
    if (!aFree && !bFree) return;
    const ax = nearest(a, b.x);
    const bx = nearest(b, ax);
    const dx = bx - ax || 0.01;
    const dy = b.y - a.y || 0.01;
    const distance = Math.hypot(dx, dy);
    const least = girth(a) + girth(b) + FIELD.gap * 0.6;
    if (distance >= least) return;
    const nx = dx / distance;
    const ny = dy / distance;
    const push = (least - distance) * 0.6;
    a.x -= nx * push * (aFree / (aFree + bFree));
    a.y -= ny * push * (aFree / (aFree + bFree));
    b.x += nx * push * (bFree / (aFree + bFree));
    b.y += ny * push * (bFree / (aFree + bFree));
    /* Whatever speed carried them together is spent. */
    const closing = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
    if (closing < 0) {
      a.vx += nx * closing * 0.5 * aFree;
      a.vy += ny * closing * 0.5 * aFree;
      b.vx -= nx * closing * 0.5 * bFree;
      b.vy -= ny * closing * 0.5 * bFree;
    }
  };
  /* A thought's two dots take room too: others keep off them. */
  const offTail = (owner: Thought, b: Thought) => {
    if (!free(b) && !free(owner)) return;
    const size = girth(owner);
    const t = roomy ? owner.out : 0;
    const dx = b.x - (owner.x + (TAIL.x + (TAIL_OPEN.x - TAIL.x) * t) * size) || 0.01;
    const dy = b.y - (owner.y + (TAIL.y + (TAIL_OPEN.y - TAIL.y) * t) * size) || 0.01;
    const distance = Math.hypot(dx, dy);
    const least = (TAIL.r + (TAIL_OPEN.r - TAIL.r) * t) * size + girth(b) + 4;
    if (distance >= least) return;
    const push = (least - distance) * 0.6;
    const mover = free(b) ? b : owner;
    const way = free(b) ? 1 : -1;
    mover.x += (dx / distance) * push * way;
    mover.y += (dy / distance) * push * way;
  };
  const step = (now: number) => {
    frame = requestAnimationFrame(step);
    const dt = Math.min((now - last) / 1000, 0.04);
    last = now;
    if (dt <= 0 || !bodies.length) return;
    const ease = (rate: number) => 1 - Math.exp(-dt * rate);

    /* Pausing lets the drift run down instead of freezing it mid-move. */
    drift += ((paused ? 0 : 1) - drift) * ease(2.5);
    clock += dt * drift;
    recede += ((current ? 1 : 0) - recede) * ease(7);
    pointer.vx *= Math.exp(-dt * 7);
    pointer.vy *= Math.exp(-dt * 7);
    const speed = Math.hypot(pointer.vx, pointer.vy);

    for (const b of bodies) {
      b.out += ((b === current ? 1 : 0) - b.out) * ease(9);
      if (b === current) {
        b.vx = b.vy = 0;
        b.x += (b.toX - b.x) * ease(10);
        b.y += (b.toY - b.y) * ease(10);
        continue;
      }
      if (b === hovered) {
        b.vx = b.vy = 0;
        continue;
      }

      const towardX = b.homeX + 22 * sway * (Math.sin(clock * b.pace[0] + b.start[0]) + 0.5 * Math.sin(clock * b.pace[1] + b.start[1]));
      const towardY = b.homeY + 14 * sway * (Math.cos(clock * b.pace[2] + b.start[2]) + 0.5 * Math.sin(clock * b.pace[3] + b.start[3]));
      let ax = (towardX - b.x) * 2.2;
      let ay = (towardY - b.y) * 2.2;

      /* The stir: strongest a little way off the pointer, nothing right under it, so a thought never runs from it. */
      if (pointer.on && !paused && speed > 2) {
        const dx = b.x - pointer.x;
        const dy = b.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        const from = b.r + 10;
        const range = b.r + 150;
        if (distance > from && distance < range) {
          const u = (distance - from) / (range - from);
          const pull = 6.75 * u * (1 - u) * (1 - u);
          ax += pointer.vx * pull * 1.1 + (dx / distance) * speed * pull * 0.5;
          ay += pointer.vy * pull * 1.1 + (dy / distance) * speed * pull * 0.5;
        }
      }

      /* Heavily damped: a stirred thought glides back, it does not bounce. */
      b.vx = (b.vx + ax * dt) * Math.exp(-dt * 3.2);
      b.vy = (b.vy + ay * dt) * Math.exp(-dt * 3.2);
      const pace = Math.hypot(b.vx, b.vy);
      if (pace > 140) {
        b.vx *= 140 / pace;
        b.vy *= 140 / pace;
      }
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }

    const { edge, top } = FIELD;
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          apart(bodies[i], bodies[j]);
          offTail(bodies[i], bodies[j]);
          offTail(bodies[j], bodies[i]);
        }
      }
      /* The walls have the last word, so nothing is pushed out of the field. */
      for (const b of bodies) {
        if (!free(b)) continue;
        const x = clamp(b.x, edge + b.r, width - edge - b.r);
        const y = clamp(b.y, top + b.r, lowest(b.r, height, roomy ? pillH : 0));
        if (x !== b.x) b.vx = 0;
        if (y !== b.y) b.vy = 0;
        b.x = x;
        b.y = y;
      }
    }
    draw();
  };

  const run = () => {
    cancelAnimationFrame(frame);
    if (reduce.matches || !seen || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };

  /* With reduced motion nothing drifts or gives way: a thought opens where it is, at once. */
  const settle = () => {
    for (const b of bodies) {
      b.out = b === current ? 1 : 0;
      if (b === current) {
        b.x = b.toX;
        b.y = b.toY;
      } else {
        b.x = b.homeX;
        b.y = b.homeY;
      }
    }
    draw();
  };

  function close(b: Thought) {
    b.el.removeAttribute('data-open');
    if (current === b) current = null;
    root!.toggleAttribute('data-busy', !!current);
    if (reduce.matches) settle();
  }

  const open = (b: Thought) => {
    window.clearTimeout(leaving);
    if (current === b) return;
    if (current) close(current);
    /* It opens to the right where there is room, to the left where there is not. */
    if (b.out < 0.05) {
      const room = pillH / 2 + reach() + FIELD.edge;
      b.flip = b.x + room > width && b.x > width / 2;
      b.el.toggleAttribute('data-flip', b.flip);
    }
    current = b;
    aim(b);
    b.el.setAttribute('data-open', '');
    root.setAttribute('data-busy', '');
    if (reduce.matches) settle();
  };

  for (const b of all) {
    const { link } = b;
    link.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      window.clearTimeout(leaving);
      window.clearTimeout(intent);
      hovered = b;
      /* It holds still at once, and opens when the pointer has stayed. */
      intent = window.setTimeout(() => open(b), 110);
    });
    link.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'touch') return;
      window.clearTimeout(intent);
      if (hovered === b) hovered = null;
      if (current === b && !link.matches(':focus-visible')) leaving = window.setTimeout(() => close(b), 130);
    });
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) open(b);
    });
    link.addEventListener('blur', () => {
      if (current === b && hovered !== b) close(b);
    });
    /* On touch the first tap opens a thought and the second follows it. */
    link.addEventListener('pointerdown', (event) => {
      b.tapped = event.pointerType === 'touch' && current !== b;
    });
    link.addEventListener('click', (event) => {
      if (!b.tapped) return;
      b.tapped = false;
      event.preventDefault();
      open(b);
    });
  }

  root.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const box = field.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const gap = (event.timeStamp - pointer.at) / 1000;
    if (pointer.on && gap > 0 && gap < 0.12) {
      pointer.vx += ((x - pointer.x) / gap - pointer.vx) * 0.35;
      pointer.vy += ((y - pointer.y) / gap - pointer.vy) * 0.35;
      const speed = Math.hypot(pointer.vx, pointer.vy);
      if (speed > 1400) {
        pointer.vx *= 1400 / speed;
        pointer.vy *= 1400 / speed;
      }
    } else {
      pointer.vx = pointer.vy = 0;
    }
    pointer.x = x;
    pointer.y = y;
    pointer.at = event.timeStamp;
    pointer.on = true;
  });
  root.addEventListener('pointerleave', () => {
    pointer.on = false;
  });

  document.addEventListener('pointerdown', (event) => {
    if (current && !current.link.contains(event.target as Node)) close(current);
  }, { signal });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && current) close(current);
  }, { signal });

  const showPause = () => {
    if (pauseButton) pauseButton.hidden = reduce.matches;
  };
  pauseButton?.addEventListener('click', () => {
    paused = !paused;
    pauseButton.toggleAttribute('data-paused', paused);
    if (pauseLabel) pauseLabel.textContent = paused ? 'Resume the drift' : 'Pause the drift';
  });
  reduce.addEventListener('change', () => {
    showPause();
    layout();
    if (reduce.matches) settle();
    run();
  }, { signal });

  const watcher = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    run();
  });
  watcher.observe(root);
  document.addEventListener('visibilitychange', run, { signal });

  let resized = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resized);
    resized = requestAnimationFrame(() => {
      layout();
      if (reduce.matches) settle();
    });
  }, { signal });

  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(resized);
    window.clearTimeout(intent);
    window.clearTimeout(leaving);
    watcher.disconnect();
  });

  showPause();
  layout();
  draw();
  root.setAttribute('data-live', '');
  run();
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
  initThoughts();
  initSlip();
}

document.addEventListener('astro:after-swap', () => document.documentElement.classList.add('js'));
document.addEventListener('astro:page-load', init);
