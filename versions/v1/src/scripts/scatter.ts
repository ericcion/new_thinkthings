/* Places circles in a box so none touch: an even start, then pushed apart.
   The build uses it for where the thoughts sit before the script runs, the browser for the real field,
   and again, from where they already are, each time two thoughts trade sizes. */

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
