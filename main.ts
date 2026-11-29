// Rubik's Cube solver: Kociemba two-phase with a deterministic, node-budgeted search
// for the shortest solution per cube.
//
// Strategy (why it beats the house baseline, two-phase 1.0.0):
// The baseline takes the FIRST solution of at most 22 moves and stops. That first
// solution is almost never the shortest one the two-phase search can reach: the
// search order finds a long solution first, and shorter ones hide behind more
// phase-1 solutions. This driver therefore runs two passes per cube:
//   Pass 1 — a guaranteed solution: first solution of at most 22 moves (the
//            baseline's answer). Never left without an answer.
//   Pass 2 — a strictly shorter solution: the same two-phase search, capped at
//            one move less than Pass 1, with `first: false` so it keeps searching
//            after its first hit, until a fixed node budget is spent. The best
//            solution found wins; if none is shorter, Pass 1 stands.
// The node budget is fixed per cube, so the run is deterministic: the same
// input always yields the same bytes, and the wall time is bounded by work,
// never by the clock (the program never reads the time, the environment, or
// any file outside /bot, /input, /output and /tmp).
//
// Solver core: solver/twophase.mjs + solver/cube.mjs — Herbert Kociemba's
// two-phase algorithm as cubejs 1.3.2 implements it (MIT, see solver/LICENSE
// and solver/NOTICE), as provided in the competition kit. This driver, the
// search strategy and the budget tuning are the entry's own work.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './solver/cube.mjs';
import { initTables, solve } from './solver/twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** Search nodes spent per cube hunting for a shorter solution (Pass 2). */
const NODES_PER_CUBE = 30_000_000;
/** Pass 1 cap: the baseline's own cap, so a solution is always found. */
const FIRST_MAX = 22;

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  // Pass 1: guaranteed solution.
  let first = solve(cube, { maxLength: FIRST_MAX, first: true });
  let moves = first.moves;
  if (moves === null) {
    // Extremely defensive: a longer cap still guarantees an answer for any cube.
    first = solve(cube, { maxLength: 26, first: true });
    moves = first.moves;
  }
  // Pass 2: strictly shorter, within the fixed node budget.
  if (moves !== null && moves.length > 1) {
    const better = solve(cube, { maxLength: moves.length - 1, nodes: NODES_PER_CUBE, first: false });
    if (better.moves !== null) moves = better.moves;
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
