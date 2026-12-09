/* Places circles in a box so none touch: an even start, then pushed apart.
   The build uses it for where the thoughts sit before the script runs, the browser for the real field. */

export interface Spot {
  x: number;
  y: number;
}

/** Shared measures of the field, in px. `tail` is how far the two dots hang below a circle, in radii. */
export const FIELD = { edge: 18, top: 10, bottom: 6, gap: 20, tail: 0.84 };

/** One circle that covers a thought's two dots, in radii from its centre: at rest, and open, when the dots are smaller. */
export const TAIL = { x: -0.55, y: 1.42, r: 0.5 };
export const TAIL_OPEN = { x: -0.49, y: 1.26, r: 0.31, drop: 0.52 };

const halton = (index: number, base: number) => {
  let fraction = 1;
  let result = 0;
  for (let i = index; i > 0; i = Math.floor(i / base)) {
    fraction /= base;
    result += fraction * (i % base);
  }
  return result;
};

/** The lowest a thought's centre may rest. Its dots must clear the board, and where it opens under a pointer
    (`open` is the open bubble's height) it must be able to rise clear of the board without leaving that pointer. */
export function lowest(r: number, height: number, open = 0) {
  const own = height - FIELD.bottom - r * (1 + FIELD.tail);
  if (!open) return own;
  return Math.min(own, height - FIELD.bottom - (open / 2) * (1 + TAIL_OPEN.drop) + (open / 2 - 8) - r * 0.6);
}

export function scatter(radii: number[], width: number, height: number, open = 0): Spot[] {
  const { edge, top, gap } = FIELD;
  const hold = (spot: Spot, r: number) => {
    spot.x = Math.min(Math.max(spot.x, edge + r), Math.max(edge + r, width - edge - r));
    spot.y = Math.min(Math.max(spot.y, top + r), Math.max(top + r, lowest(r, height, open)));
  };

  const spots = radii.map((r, i) => {
    const spot = { x: halton(i + 1, 2) * width, y: halton(i + 1, 3) * height };
    hold(spot, r);
    return spot;
  });

  const rounds = 320;
  for (let round = 0; round < rounds; round++) {
    /* Early rounds ask for more room than is needed, which evens the scatter out. */
    const room = gap * (1 + 2.5 * (1 - round / rounds));
    for (let i = 0; i < spots.length; i++) {
      for (let j = 0; j < spots.length; j++) {
        if (j === i) continue;
        const a = spots[i];
        const b = spots[j];
        /* Circle against circle once per pair, then i's two dots against j's circle. */
        const shapes = j > i ? [[a.x, a.y, radii[i] + room]] : [];
        shapes.push([a.x + TAIL.x * radii[i], a.y + TAIL.y * radii[i], TAIL.r * radii[i] + gap * 0.3]);
        for (const [x, y, r] of shapes) {
          const dx = b.x - x || 0.01;
          const dy = b.y - y || 0.01;
          const distance = Math.hypot(dx, dy);
          const least = r + radii[j];
          if (distance >= least) continue;
          const push = ((least - distance) / distance) * 0.25;
          a.x -= dx * push;
          a.y -= dy * push;
          b.x += dx * push;
          b.y += dy * push;
        }
      }
      hold(spots[i], radii[i]);
    }
  }
  return spots;
}
