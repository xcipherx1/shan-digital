/** The rank grid: 49 points across a town, each showing where one business appears in Google from that spot. */

export const SIDE = 7;
export const CELLS = SIDE * SIDE;

/** Lime is reserved for "found": top three, the map pack. */
export const RANK_COLOUR = { lost: "#ff5a3c", climb: "#ffb42e", found: "#c9f73a" } as const;

export const rankColour = (rank: number) =>
  rank <= 3 ? RANK_COLOUR.found : rank <= 10 ? RANK_COLOUR.climb : RANK_COLOUR.lost;

export const rankLabel = (rank: number) => (rank > 20 ? "20+" : String(rank));

/** Repeatable noise, so the same town always gives the same grid. */
export const noise = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Position at one grid point. `pin` is the business in grid units, `done` is
 * how much of the work has happened (0 to 1). Distance still costs you at 1:
 * that is how Google's local results behave.
 */
export function rankAt(cell: number, pin: readonly [number, number], done: number, seed = 0): number {
  const x = cell % SIDE;
  const y = Math.floor(cell / SIDE);
  const d = Math.hypot(x - pin[0], y - pin[1]) / SIDE;
  const raw = 1 + d * mix(30, 3.4, done) + noise(cell + seed * 97) * mix(9, 1.4, done) + mix(3, 0, done);
  return Math.min(21, Math.max(1, Math.round(raw)));
}

export const foundCount = (pin: readonly [number, number], done: number, seed = 0) =>
  Array.from({ length: CELLS }, (_, i) => rankAt(i, pin, done, seed)).filter((r) => r <= 3).length;
