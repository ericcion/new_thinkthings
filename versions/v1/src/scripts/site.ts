/* Behaviour for the whole site. Runs on first load and after every view transition. */

import { initBrief } from '@shared/scripts/brief';
import { FIELD, TAIL_OPEN, around, lowest, relax, scatter } from './scatter';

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

/* The thoughts: bubbles adrift, trading sizes now and then. The pointer stirs them as it passes, and where it
   rests one opens; the others shrink and make room around it, and come back when it shuts. */
function initThoughts() {
  const root = document.querySelector<HTMLElement>('[data-thoughts]');
  const field = root?.querySelector<HTMLElement>('[data-thoughts-field]');
  if (!root || !field) return;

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
    /* Its size, as the data gives it: a diameter in px at the default text size. Trades change it. */
    d: parseFloat(el.style.getPropertyValue('--d')),
    /* Four slow waves, each with its own period and start, make the drift. */
    pace: [TAU / (13 + 9 * part(i, 1)), TAU / (7 + 5 * part(i, 2)), TAU / (15 + 8 * part(i, 3)), TAU / (8 + 6 * part(i, 4))],
    start: [TAU * part(i, 5), TAU * part(i, 6), TAU * part(i, 7), TAU * part(i, 8)],
    /* Its radius in px as drawn, easing towards rTo, the radius of its size, after a trade. */
    r: 0,
    rTo: 0,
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
    /* The share of its size it is drawn at, easing towards qTo: below 1 while another thought is open. */
    q: 1,
    qTo: 1,
    /* Its place while another thought is open. */
    planX: 0,
    planY: 0,
    /* Gliding straight to its place around an open thought, or back home once it has shut. */
    held: false,
    /* How far it may still be pushed aside in this frame, so making room is a glide and never a jump. */
    give: 0,
  }));
  type Thought = (typeof all)[number];

  let bodies: Thought[] = [];
  let width = 0;
  let height = 0;
  let pillW = 0;
  let pillH = 0;
  let sway = 1;
  /* Where the open bubble takes less than most of the field's width, homes keep room under them for its dots. */
  let roomy = true;
  /* The share of their size the others draw back to while a thought is open (--recede), and the least share
     one is ever shrunk to so that it fits. */
  let recede = 0.6;
  const LEAST = 0.3;
  /* px per unit of size: --k times the root text size over 16. */
  let unit = 1;

  let hovered: Thought | null = null;
  let current: Thought | null = null;
  let seen = true;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let trades = 0;
  let nextTrade = 2.4;
  let intent = 0;
  let leaving = 0;
  const pointer = { x: 0, y: 0, vx: 0, vy: 0, on: false, at: 0 };

  const draw = () => {
    for (const b of bodies) b.el.style.translate = `${b.x.toFixed(1)}px ${b.y.toFixed(1)}px`;
  };
  const resize = (b: Thought) => b.el.style.setProperty('--d', ((b.r * 2) / unit).toFixed(2));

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
    unit = k * rem;
    roomy = width >= pillW * 1.6;
    recede = parseFloat(getComputedStyle(root).getPropertyValue('--recede')) || 0.6;
    for (const b of all) {
      b.rTo = (b.d * unit) / 2;
      b.r = b.rTo;
      resize(b);
    }

    const homes = scatter(bodies.map((b) => b.rTo), width, height, roomy ? pillH : 0);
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
      if (bodies.includes(current)) {
        aim(current);
        plan();
      } else close(current);
    }
  };

  /* Two bodies that touch are eased apart. An open one is a bar with round ends, and it does not give way. */
  const girth = (b: Thought) => {
    const rest = b.r * b.q;
    return rest + (pillH / 2 - rest) * b.out;
  };
  /* The open thought does not give way, nor the one under the pointer, nor one that is still shrinking shut:
     it closes where it stood. */
  const free = (b: Thought) => (b === hovered || b === current || b.out > 0.05 ? 0 : 1);
  const far = (b: Thought) => b.x + reach() * b.out * (b.flip ? -1 : 1);
  const nearest = (b: Thought, x: number) => clamp(x, Math.min(b.x, far(b)), Math.max(b.x, far(b)));
  const opened = (b: Thought) => !free(b) && b.out > 0.02;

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
    /* Every push is paced, so making room is a glide and a thought coming back never shoves its neighbour. */
    const forA = Math.min(push * (aFree / (aFree + bFree)), a.give);
    const forB = Math.min(push * (bFree / (aFree + bFree)), b.give);
    a.give -= forA;
    b.give -= forB;
    a.x -= nx * forA;
    a.y -= ny * forA;
    b.x += nx * forB;
    b.y += ny * forB;
    /* Whatever speed carried them together is spent. */
    const closing = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
    if (closing < 0) {
      a.vx += nx * closing * 0.5 * aFree;
      a.vy += ny * closing * 0.5 * aFree;
      b.vx -= nx * closing * 0.5 * bFree;
      b.vy -= ny * closing * 0.5 * bFree;
    }
  };
  /* An open thought's two dots take room too: as they come out of its left end, the others keep off them. */
  const offTail = (owner: Thought, b: Thought) => {
    if (!opened(owner) || !free(b)) return;
    const size = girth(owner);
    const t = owner.out;
    const tx = Math.min(owner.x, far(owner)) + TAIL_OPEN.x * size;
    const ty = owner.y + TAIL_OPEN.y * size;
    const dx = nearest(b, tx) - tx || 0.01;
    const dy = b.y - ty || 0.01;
    const distance = Math.hypot(dx, dy);
    const least = TAIL_OPEN.r * size * t + girth(b) + 4 + 5 * t;
    if (distance >= least) return;
    const push = Math.min((least - distance) * 0.6, b.give);
    b.give -= push;
    b.x += (dx / distance) * push;
    b.y += (dy / distance) * push;
  };

  /* Everything is eased apart a few times over, and the walls have the last word, so nothing leaves the field. */
  const separate = () => {
    const { edge, top } = FIELD;
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          apart(bodies[i], bodies[j]);
          offTail(bodies[i], bodies[j]);
          offTail(bodies[j], bodies[i]);
        }
      }
      for (const b of bodies) {
        if (!free(b)) continue;
        /* One gliding to its place keeps only to the walls: its place is where it may be. */
        const size = b.r * b.q;
        const x = clamp(b.x, edge + size, width - edge - size);
        const y = clamp(b.y, top + size, lowest(size, height, b.held || !roomy ? 0 : pillH));
        if (x !== b.x) b.vx = 0;
        if (y !== b.y) b.vy = 0;
        b.x = x;
        b.y = y;
      }
    }
  };

  /* How deep a circle reaches into the open thought, its dots included. Above zero, it is under it. */
  const into = (bar: Thought, x: number, y: number, r: number) => {
    const half = pillH / 2;
    const left = (bar.flip ? bar.toX - reach() : bar.toX) - half;
    const plate = r - Math.hypot(x - clamp(x, left, left + pillW), y - clamp(y, bar.toY - half, bar.toY + half));
    const tail = TAIL_OPEN.r * half + r - Math.hypot(x - (left + half + TAIL_OPEN.x * half), y - (bar.toY + TAIL_OPEN.y * half));
    return Math.max(plate, tail);
  };
  const covered = (bar: Thought, b: Thought, slack: number) => into(bar, b.x, b.y, girth(b)) > -slack;
  /* While one is open the others draw back to a share of their size and are placed around it, from where they
     stand: each leaves from under it by the shortest way, and all keep clear of it, its dots and each other.
     One that still cannot fit is drawn smaller again. None is hidden. */
  const plan = () => {
    const bar = current;
    if (!bar) return;
    const x0 = bar.flip ? bar.toX - reach() : bar.toX;
    const others = bodies.filter((b) => b !== bar);
    const spots = others.map((b) => ({ x: b.x, y: b.y }));
    for (const b of others) b.qTo = recede;
    for (let attempt = 0; attempt < 8; attempt++) {
      const caught = around(spots, others.map((b) => b.rTo * b.qTo), width, height, { x0, x1: x0 + reach(), y: bar.toY, half: pillH / 2 });
      let again = false;
      caught.forEach((depth, i) => {
        const b = others[i];
        if (depth > 0.5 && b.qTo > LEAST) {
          b.qTo = Math.max(LEAST, b.qTo * 0.85);
          again = true;
        }
      });
      if (!again) break;
    }
    others.forEach((b, i) => {
      b.planX = spots[i].x;
      b.planY = spots[i].y;
      b.held = true;
      b.el.style.setProperty('--q', b.qTo.toFixed(3));
    });
    bar.qTo = 1;
    bar.held = false;
  };

  /* Every few seconds a thought trades sizes with its nearest neighbour of a clearly different size: one grows
     as the other shrinks, and the field makes room from where everything already stands, so nothing travels
     further than it must. Nothing trades while a thought is open or under the pointer. */
  const trade = () => {
    const ready = (b: Thought) => b !== hovered && b !== current && b.out < 0.05 && !b.held && b.q > 0.99 && Math.abs(b.rTo - b.r) < 0.5;
    const pool = bodies.filter(ready);
    if (pool.length < 2) return;
    const a = pool[Math.floor(part(trades, 11) * pool.length)];
    trades += 1;
    const away = (o: Thought) => Math.hypot(o.homeX - a.homeX, o.homeY - a.homeY);
    const b = pool.filter((o) => o !== a && Math.abs(o.d - a.d) >= 18).sort((p, q) => away(p) - away(q))[0];
    if (!b) return;
    [a.d, b.d] = [b.d, a.d];
    a.rTo = (a.d * unit) / 2;
    b.rTo = (b.d * unit) / 2;
    const homes = relax(
      bodies.map((o) => ({ x: o.homeX, y: o.homeY })),
      bodies.map((o) => o.rTo),
      width,
      height,
      roomy ? pillH : 0,
      90,
      0.4,
    );
    bodies.forEach((o, i) => {
      o.homeX = homes[i].x;
      o.homeY = homes[i].y;
    });
  };

  const step = (now: number) => {
    frame = requestAnimationFrame(step);
    const dt = Math.min((now - last) / 1000, 0.04);
    last = now;
    if (dt <= 0 || !bodies.length) return;
    const ease = (rate: number) => 1 - Math.exp(-dt * rate);

    clock += dt;
    if (!current && !hovered) {
      nextTrade -= dt;
      if (nextTrade <= 0) {
        trade();
        nextTrade = 2.4 + 1.6 * part(trades, 12);
      }
    }
    pointer.vx *= Math.exp(-dt * 7);
    pointer.vy *= Math.exp(-dt * 7);
    const speed = Math.hypot(pointer.vx, pointer.vy);

    for (const b of bodies) {
      /* A traded size is taken up slowly, as a breath, not a jump. */
      if (b.r !== b.rTo) {
        b.r = Math.abs(b.rTo - b.r) < 0.05 ? b.rTo : b.r + (b.rTo - b.r) * ease(1.4);
        resize(b);
      }
      /* Drawn back or brought back as the CSS does it: 0.4s on the same curve. */
      b.q = Math.abs(b.qTo - b.q) < 0.002 ? b.qTo : b.q + (b.qTo - b.q) * ease(7);
      b.out += ((b === current ? 1 : 0) - b.out) * ease(9);
      /* Being pushed is paced: quick enough to clear the open thought, slow enough to read as the same water. */
      b.give = 380 * dt;
      if (b === current) {
        b.vx = b.vy = 0;
        b.x += (b.toX - b.x) * ease(10);
        b.y += (b.toY - b.y) * ease(10);
        continue;
      }
      if (b === hovered || b.out > 0.05) {
        b.vx = b.vy = 0;
        continue;
      }

      /* Around an open thought the drift all but stops, so the others keep to the room they were given. */
      const calm = current ? 0.12 : 1;
      const towardX = (current ? b.planX : b.homeX) + 22 * sway * calm * (Math.sin(clock * b.pace[0] + b.start[0]) + 0.5 * Math.sin(clock * b.pace[1] + b.start[1]));
      const towardY = (current ? b.planY : b.homeY) + 14 * sway * calm * (Math.cos(clock * b.pace[2] + b.start[2]) + 0.5 * Math.sin(clock * b.pace[3] + b.start[3]));

      /* Making room, and coming back once the open thought has shut, are glides straight to the place. */
      if (b.held) {
        const size = b.rTo * b.qTo;
        const tx = clamp(towardX, FIELD.edge + size, width - FIELD.edge - size);
        const ty = clamp(towardY, FIELD.top + size, lowest(size, height, current || !roomy ? 0 : pillH));
        let mx = (tx - b.x) * ease(5);
        let my = (ty - b.y) * ease(5);
        const travel = Math.hypot(mx, my);
        if (travel > 520 * dt) {
          mx *= (520 * dt) / travel;
          my *= (520 * dt) / travel;
        }
        b.x += mx;
        b.y += my;
        b.vx = b.vy = 0;
        if (!current && Math.hypot(tx - b.x, ty - b.y) < 1.5) b.held = false;
        continue;
      }

      let ax = (towardX - b.x) * 2.2;
      let ay = (towardY - b.y) * 2.2;

      /* The stir: strongest a little way off the pointer, nothing right under it, so a thought never runs from it. */
      if (pointer.on && speed > 2) {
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

    separate();
    draw();
  };

  const run = () => {
    cancelAnimationFrame(frame);
    if (reduce.matches || !seen || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };

  /* With reduced motion nothing drifts or travels: a thought opens where it is, at once, and the others are
     set straight to the places they would have glided to, and straight back when it closes. */
  const settle = () => {
    for (const b of bodies) {
      b.out = b === current ? 1 : 0;
      b.vx = b.vy = 0;
      b.q = b.qTo;
      b.held = false;
      if (b === current) {
        b.x = b.toX;
        b.y = b.toY;
      } else if (current) {
        b.x = b.planX;
        b.y = b.planY;
      } else {
        b.x = b.homeX;
        b.y = b.homeY;
      }
    }
    draw();
  };

  function close(b: Thought) {
    b.el.removeAttribute('data-open');
    if (current === b) {
      current = null;
      /* All come back to their own size and glide home, and the next trade waits until they are there. */
      for (const other of bodies) {
        other.qTo = 1;
        other.held = true;
      }
      nextTrade = Math.max(nextTrade, 2.4);
    }
    root!.toggleAttribute('data-busy', !!current);
    if (reduce.matches) settle();
  }

  const open = (b: Thought) => {
    window.clearTimeout(leaving);
    if (current === b) return;
    if (current) close(current);
    /* It opens to the right where there is room, to the left where there is not, and where both sides have
       room, towards the side with fewer thoughts in the way. */
    if (b.out < 0.05) {
      const room = pillH / 2 + reach() + FIELD.edge;
      const rightward = b.x + room <= width;
      const leftward = b.x - room >= 0;
      b.flip = !rightward && b.x > width / 2;
      if (rightward && leftward) {
        const inTheWay = (flip: boolean) => {
          b.flip = flip;
          aim(b);
          return bodies.filter((other) => other !== b && covered(b, other, 0)).length;
        };
        const right = inTheWay(false);
        b.flip = inTheWay(true) < right;
      }
      if (b.flip !== b.el.hasAttribute('data-flip')) {
        /* The mirrored resting shape is taken up at once, so it opens from its own round end. */
        b.el.setAttribute('data-still', '');
        b.el.toggleAttribute('data-flip', b.flip);
        void b.link.offsetWidth;
        b.el.removeAttribute('data-still');
      }
    }
    current = b;
    aim(b);
    plan();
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
      /* Leaving the open thought, or one the pointer crossed on its way out of it, shuts the open one. */
      const shut = current;
      if (shut && (shut === b || !shut.link.matches(':hover')) && !shut.link.matches(':focus-visible')) {
        window.clearTimeout(leaving);
        leaving = window.setTimeout(() => close(shut), 130);
      }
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

  reduce.addEventListener('change', () => {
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

  layout();
  draw();
  root.setAttribute('data-live', '');
  run();
}

function init() {
  page.abort();
  page = new AbortController();
  document.documentElement.classList.add('js');
  initMenu();
  initThoughts();
  initBrief();
}

document.addEventListener('astro:after-swap', () => document.documentElement.classList.add('js'));
document.addEventListener('astro:page-load', init);
