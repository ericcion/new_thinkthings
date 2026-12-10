/* Places circles in a box so none touch: an even start, then pushed apart.
   The build uses it for where the thoughts sit before the script runs, the browser for the real field,
   again, from where they already are, each time two thoughts trade sizes, and around an open thought. */

export interface Spot {
  x: number;
  y: number;
}

/** Shared measures of the field, in px. */
export const FIELD = { edge: 18, top: 10, bottom: 6, gap: 14 };

/** One circle that covers an open thought's two dots, in half-heights of the open bubble, from the centre of
    its left end (the logo's dots hang from the left of its bubble whichever way a thought opens).
    `drop` is how far below the bubble the lower dot reaches. A thought at rest has no dots. */
export const TAIL_OPEN = { x: -0.7, y: 1.16, r: 0.33, drop: 0.41 };

const halton = (index: number, base: number) => {
  let fraction = 1;
  let result = 0;
  for (let i = index; i > 0; i = Math.floor(i / base)) {
    fraction /= base;
    result += fraction * (i % base);
  }
  return result;
};

/** The lowest a thought's centre may rest. It must clear the board, and where it opens under a pointer
    (`open` is the open bubble's height) it must be able to rise clear of the board, dots and all,
    without leaving that pointer. */
export function lowest(r: number, height: number, open = 0) {
  const own = height - FIELD.bottom - r;
  if (!open) return own;
  return Math.min(own, height - FIELD.bottom - (open / 2) * (1 + TAIL_OPEN.drop) + (open / 2 - 8) - r * 0.6);
}

/** Pushes circles apart from where they stand. `even` asks for more room than needed in the early rounds,
    which evens a fresh scatter out; from settled places it is left low, so nothing moves further than it must. */
export function relax(spots: Spot[], radii: number[], width: number, height: number, open = 0, rounds = 320, even = 2.5) {
  const { edge, top, gap } = FIELD;
  const hold = (spot: Spot, r: number) => {
    spot.x = Math.min(Math.max(spot.x, edge + r), Math.max(edge + r, width - edge - r));
    spot.y = Math.min(Math.max(spot.y, top + r), Math.max(top + r, lowest(r, height, open)));
  };
  spots.forEach((spot, i) => hold(spot, radii[i]));

  for (let round = 0; round < rounds; round++) {
    const room = gap * (1 + even * (1 - round / rounds));
    for (let i = 0; i < spots.length; i++) {
      for (let j = i + 1; j < spots.length; j++) {
        const a = spots[i];
        const b = spots[j];
        const dx = b.x - a.x || 0.01;
        const dy = b.y - a.y || 0.01;
        const distance = Math.hypot(dx, dy);
        const least = radii[i] + radii[j] + room;
        if (distance >= least) continue;
        const push = ((least - distance) / distance) * 0.25;
        a.x -= dx * push;
        a.y -= dy * push;
        b.x += dx * push;
        b.y += dy * push;
      }
      hold(spots[i], radii[i]);
    }
  }
  return spots;
}

export function scatter(radii: number[], width: number, height: number, open = 0): Spot[] {
  const spots = radii.map((_, i) => ({ x: halton(i + 1, 2) * width, y: halton(i + 1, 3) * height }));
  return relax(spots, radii, width, height, open);
}

/** An open thought as the others see it: a bar with round ends, from the centre of its left end (x0) to the
    centre of its right end (x1), at height y, `half` its half-height. Its dots hang from its left end. */
export interface Bar {
  x0: number;
  x1: number;
  y: number;
  half: number;
}

/** Places the other thoughts around an open one, from where they stand, at the radii given (their shrunken
    sizes). One under the bar first leaves by the shortest way that stays in the field; then all are pushed
    apart, off the bar, off its dots and back inside the walls. Moves the spots, and returns for each how far it
    is still caught (0 when it keeps at least `need` from everything), so the caller can shrink it further. */
export function around(spots: Spot[], radii: number[], width: number, height: number, bar: Bar, gap = FIELD.gap, need = FIELD.gap * 0.6, rounds = 200) {
  const { edge, top } = FIELD;
  const tail = { x: bar.x0 + TAIL_OPEN.x * bar.half, y: bar.y + TAIL_OPEN.y * bar.half, r: TAIL_OPEN.r * bar.half };
  const inside = (spot: Spot, r: number): Spot => ({
    x: Math.min(Math.max(spot.x, edge + r), Math.max(edge + r, width - edge - r)),
    y: Math.min(Math.max(spot.y, top + r), Math.max(top + r, lowest(r, height))),
  });
  const offBar = (spot: Spot) => {
    const dx = spot.x - Math.min(Math.max(spot.x, bar.x0), bar.x1);
    const dy = spot.y - bar.y || -0.01;
    return { dx, dy, distance: Math.hypot(dx, dy) };
  };

  /* How far a circle is still under the bar or its dots. */
  const under = (spot: Spot, r: number) =>
    Math.max(bar.half + r + gap - offBar(spot).distance, tail.r + r + gap - Math.hypot(spot.x - tail.x, spot.y - tail.y), 0);

  spots.forEach((spot, i) => {
    const r = radii[i];
    if (!under(spot, r)) return;
    const reach = bar.half + r + gap;
    const { dx, dy } = offBar(spot);
    const rise = Math.sqrt(Math.max(reach * reach - dx * dx, 0));
    const side = Math.sqrt(Math.max(reach * reach - dy * dy, 0));
    /* Going down, it passes under the dots as well where they hang. */
    const clear = tail.r + r + gap;
    const drop = Math.sqrt(Math.max(clear * clear - (spot.x - tail.x) ** 2, 0));
    const ways = [
      { x: spot.x, y: bar.y - rise },
      { x: spot.x, y: Math.max(bar.y + rise, drop ? tail.y + drop : 0) },
      { x: bar.x0 - side, y: spot.y },
      { x: bar.x1 + side, y: spot.y },
      /* Under the dots, it may also go out past them. */
      { x: tail.x - (tail.r + r + gap), y: Math.max(spot.y, bar.y + reach) },
    ];
    let best = spot;
    let cost = Infinity;
    for (const way of ways) {
      const held = inside(way, r);
      /* A way that runs into a wall, the bar or the dots is all but closed. */
      const price = Math.hypot(held.x - spot.x, held.y - spot.y) + 12 * under(held, r);
      if (price < cost) {
        best = held;
        cost = price;
      }
    }
    spot.x = best.x;
    spot.y = best.y;
  });

  const away = (spot: Spot, x: number, y: number, least: number) => {
    const dx = spot.x - x || 0.01;
    const dy = spot.y - y || -0.01;
    const distance = Math.hypot(dx, dy);
    if (distance >= least) return;
    spot.x += (dx / distance) * (least - distance);
    spot.y += (dy / distance) * (least - distance);
  };

  for (let round = 0; round < rounds; round++) {
    for (let i = 0; i < spots.length; i++) {
      for (let j = i + 1; j < spots.length; j++) {
        const a = spots[i];
        const b = spots[j];
        const dx = b.x - a.x || 0.01;
        const dy = b.y - a.y || 0.01;
        const distance = Math.hypot(dx, dy);
        const least = radii[i] + radii[j] + gap;
        if (distance >= least) continue;
        const push = ((least - distance) / distance) * 0.25;
        a.x -= dx * push;
        a.y -= dy * push;
        b.x += dx * push;
        b.y += dy * push;
      }
    }
    spots.forEach((spot, i) => {
      const { dx, dy } = offBar(spot);
      away(spot, spot.x - dx, spot.y - dy, bar.half + radii[i] + gap);
      away(spot, tail.x, tail.y, tail.r + radii[i] + gap);
      Object.assign(spot, inside(spot, radii[i]));
    });
  }

  return spots.map((spot, i) => {
    const r = radii[i];
    let caught = Math.max(bar.half + r + need - offBar(spot).distance, tail.r + r + need - Math.hypot(spot.x - tail.x, spot.y - tail.y));
    spots.forEach((other, j) => {
      if (j !== i) caught = Math.max(caught, r + radii[j] + need - Math.hypot(spot.x - other.x, spot.y - other.y));
    });
    return Math.max(caught, 0);
  });
}
