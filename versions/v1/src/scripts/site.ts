/* Behaviour for the whole site. Runs on first load and after every view transition. */

import { initBrief } from '@shared/scripts/brief';
import { FIELD, TAIL, TAIL_OPEN, lowest, scatter } from './scatter';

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
    /* The way it leaves from under an open thought: 0 not chosen yet, 1 up, 2 down, 3 left, 4 right, -1 no way out. */
    exit: 0,
    /* How far it may still be moved aside in this frame, so making room is a glide and never a jump. */
    give: 0,
    ducked: false,
    /* Its two dots are hidden while they would lie under the open thought. */
    bare: false,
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
  /* When the open thought opened. */
  let since = 0;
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
    roomy = width >= pillW * 1.6;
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
  /* The open thought does not give way, nor the one under the pointer, nor one that is still shrinking shut:
     it closes where it stood. */
  const free = (b: Thought) => (b === hovered || b === current || b.out > 0.05 ? 0 : 1);
  const far = (b: Thought) => b.x + (roomy ? reach() * b.out * (b.flip ? -1 : 1) : 0);
  const nearest = (b: Thought, x: number) => clamp(x, Math.min(b.x, far(b)), Math.max(b.x, far(b)));
  const opened = (b: Thought) => roomy && !free(b) && b.out > 0.02;

  /* A thought the open one reaches steps aside by the shortest way that has room for it, and keeps to that way:
     pushed straight up or down it would often be pinned against the edge of the field, half covered.
     One that would have to travel far, from right under the open thought, has no way out and ducks instead.
     Only its round body has to get clear: dots left under the open thought are simply hidden. */
  const leave = (m: Thought, bar: Thought) => {
    const half = pillH / 2;
    const r = m.r * (1 - shrink);
    const need = half + r + FIELD.gap * 0.6;
    const from = bar.flip ? bar.toX - reach() : bar.toX;
    const { edge, top } = FIELD;
    let way = -1;
    let cost = Infinity;
    const offer = (exit: number, ok: boolean, travel: number) => {
      if (ok && travel < cost) {
        way = exit;
        cost = travel;
      }
    };
    /* Room is judged with the thinnest of gaps, so a thought that only has to squeeze up a little may stay. */
    const tight = need - FIELD.gap * 0.6 + 6;
    offer(1, bar.toY - tight >= top + m.r, m.y - (bar.toY - need));
    offer(2, bar.toY + tight <= lowest(m.r, height, pillH), bar.toY + need - m.y);
    offer(3, from - tight >= edge + m.r, m.x - (from - need));
    offer(4, from + reach() + tight <= width - edge - m.r, from + reach() + need - m.x);
    return cost > 100 ? -1 : way;
  };
  /* The direction it is sent in: always its chosen way. */
  const sent = (m: Thought, bar: Thought): [number, number] | null => {
    if (!m.exit) m.exit = leave(m, bar);
    if (m.exit < 1) return null;
    return [m.exit === 3 ? -1 : m.exit === 4 ? 1 : 0, m.exit === 1 ? -1 : m.exit === 2 ? 1 : 0];
  };

  const apart = (a: Thought, b: Thought) => {
    const aFree = free(a);
    const bFree = free(b);
    if ((!aFree && !bFree) || a.ducked || b.ducked) return;
    const ax = nearest(a, b.x);
    const bx = nearest(b, ax);
    const dx = bx - ax || 0.01;
    const dy = b.y - a.y || 0.01;
    const distance = Math.hypot(dx, dy);
    const least = girth(a) + girth(b) + FIELD.gap * 0.6;
    if (distance >= least) return;
    let nx = dx / distance;
    let ny = dy / distance;
    const push = (least - distance) * 0.6;

    const bar = opened(a) ? a : opened(b) ? b : null;
    if (bar) {
      const m = bar === a ? b : a;
      const way = sent(m, bar);
      if (!way) return;
      nx = way[0] * (m === b ? 1 : -1);
      ny = way[1] * (m === b ? 1 : -1);
    }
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
  /* A thought's two dots take room too: others keep off them, all along an open one's length. */
  const offTail = (owner: Thought, b: Thought) => {
    if ((!free(b) && !free(owner)) || owner.ducked || b.ducked) return;
    const size = girth(owner);
    const t = roomy ? owner.out : 0;
    const tx = owner.x + (TAIL.x + (TAIL_OPEN.x - TAIL.x) * t) * size;
    const ty = owner.y + (TAIL.y + (TAIL_OPEN.y - TAIL.y) * t) * size;
    const dx = nearest(b, tx) - tx || 0.01;
    const dy = b.y - ty || 0.01;
    const distance = Math.hypot(dx, dy);
    const least = (TAIL.r + (TAIL_OPEN.r - TAIL.r) * t) * size + girth(b) + 4 + 5 * t;
    if (distance >= least) return;
    let push = (least - distance) * 0.6;
    if (free(b)) {
      if (opened(owner) && b.exit === -1) return;
      push = Math.min(push, b.give);
      b.give -= push;
      b.x += (dx / distance) * push;
      b.y += (dy / distance) * push;
      return;
    }
    /* Under the open thought its dots are hidden instead (see duck), so only the thought under the pointer,
       not yet open, is kept clear of here. */
    if (opened(b)) return;
    push = Math.min(push, owner.give);
    owner.give -= push;
    owner.x -= (dx / distance) * push;
    owner.y -= (dy / distance) * push;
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
        const x = clamp(b.x, edge + b.r, width - edge - b.r);
        const y = clamp(b.y, top + b.r, lowest(b.r, height, roomy ? pillH : 0));
        if (x !== b.x) b.vx = 0;
        if (y !== b.y) b.vy = 0;
        b.x = x;
        b.y = y;
      }
    }
  };

  /* The two dots as they are drawn, in units of the thought's radius: across, down, radius. */
  const DOTS = [
    [-0.4, 1.288, 0.288],
    [-0.81, 1.688, 0.156],
  ];
  /* How deep a circle reaches into the open thought, its own two dots included. Above zero, it is under it. */
  const into = (bar: Thought, x: number, y: number, r: number) => {
    const half = pillH / 2;
    const left = (bar.flip ? bar.toX - reach() : bar.toX) - half;
    const plate = r - Math.hypot(x - clamp(x, left, left + pillW), y - clamp(y, bar.toY - half, bar.toY + half));
    const tail = TAIL_OPEN.r * half + r - Math.hypot(x - (bar.toX + TAIL_OPEN.x * half), y - (bar.toY + TAIL_OPEN.y * half));
    return Math.max(plate, tail);
  };
  const covered = (bar: Thought, b: Thought, slack: number) => into(bar, b.x, b.y, girth(b)) > -slack;
  const dotted = (bar: Thought, b: Thought, slack: number) => {
    const r = girth(b);
    return DOTS.some(([across, down, size]) => into(bar, b.x + across * r, b.y + down * r, size * r) > -slack);
  };
  /* Pressed against another thought or its dots, with nowhere left to go. */
  const crowded = (b: Thought) => {
    const rb = girth(b);
    const onDots = (p: Thought, rp: number, q: Thought, rq: number) =>
      !p.bare && DOTS.some(([across, down, size]) => Math.hypot(p.x + across * rp - q.x, p.y + down * rp - q.y) < size * rp + rq - 3);
    return bodies.some((o) => {
      if (o === b || o === current || o.ducked) return false;
      const ro = girth(o);
      return Math.hypot(b.x - o.x, b.y - o.y) < rb + ro - 3 || onDots(b, rb, o, ro) || onDots(o, ro, b, rb);
    });
  };

  /* A thought with no way to step aside (a narrow field, a corner, or a place right under the open one) ducks
     out of sight instead of showing in pieces around it, and comes back where it was once the open one has
     shut. So does one that, a moment after the opening, is still caught under it or pressed against another.
     A thought that is clear but whose dots are not keeps its place and loses only its dots for the while. */
  const duck = (late = performance.now() - since > 700) => {
    if (!current && bodies.some((b) => b.out > 0.1)) return;
    const plate = current;
    const set = (b: Thought, key: 'ducked' | 'bare', on: boolean) => {
      if (b[key] === on) return;
      b[key] = on;
      b.el.toggleAttribute(`data-${key}`, on);
    };
    /* The ones pushed furthest from home are looked at first: they are the ones in the crush. */
    const order = late ? [...bodies].sort((p, q) => Math.hypot(q.x - q.homeX, q.y - q.homeY) - Math.hypot(p.x - p.homeX, p.y - p.homeY)) : bodies;
    for (const b of order) {
      if (!plate || b === plate) {
        set(b, 'ducked', false);
        set(b, 'bare', false);
        continue;
      }
      const stuck = !roomy || b.exit === -1;
      set(
        b,
        'ducked',
        b.ducked || (stuck ? covered(plate, b, 6) : late && (covered(plate, b, -4) || (b.exit > 0 && crowded(b)))),
      );
      set(b, 'bare', !b.ducked && dotted(plate, b, b.bare ? 10 : 3));
    }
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
      /* Making room is paced: quick enough to clear the open thought, slow enough to read as the same water. */
      b.give = 380 * dt;
      if (!current) b.exit = 0;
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

    separate();
    duck();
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
    recede = current ? 1 : 0;
    for (const b of bodies) {
      b.out = b === current ? 1 : 0;
      b.vx = b.vy = 0;
      if (b === current) {
        b.x = b.toX;
        b.y = b.toY;
      } else {
        b.x = b.homeX;
        b.y = b.homeY;
      }
    }
    if (current && roomy) {
      for (let round = 0; round < 80; round++) {
        for (const b of bodies) b.give = Infinity;
        separate();
      }
    }
    duck(true);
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
    /* It opens to the right where there is room, to the left where there is not, and where both sides have
       room, towards the side with fewer thoughts in the way. */
    if (b.out < 0.05) {
      const room = pillH / 2 + reach() + FIELD.edge;
      const rightward = b.x + room <= width;
      const leftward = b.x - room >= 0;
      b.flip = !rightward && b.x > width / 2;
      if (roomy && rightward && leftward) {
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
    since = performance.now();
    current = b;
    aim(b);
    /* Each of the others learns its way out now, so the ones that must duck start as the thought starts to open. */
    for (const other of bodies) {
      other.exit = other === b || !roomy ? 0 : leave(other, b);
      if (other.ducked) {
        other.ducked = false;
        other.el.removeAttribute('data-ducked');
      }
    }
    b.el.setAttribute('data-open', '');
    root.setAttribute('data-busy', '');
    if (reduce.matches) settle();
    else duck(false);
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
