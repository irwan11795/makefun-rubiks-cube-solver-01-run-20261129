# Rubik's Cube Solver

[![make.fun](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/irwan11795/makefun-rubiks-cube-solver-01-run-20261129/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/irwan11795/makefun-rubiks-cube-solver-01-run-20261129/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)

A 3x3x3 Rubik's Cube solver for [make.fun's Rubik's Cube solver bounty](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129): one program answers a set of 10 scrambled cubes, each with the shortest move string it can find in the half-turn metric.

## Approach

Herbert Kociemba's two-phase algorithm, driven to find short solutions instead of
just the first one. The house baseline (two-phase 1.0.0) takes the first solution
of at most 22 moves and stops — but that first solution is almost never the
shortest the search can reach. This entry runs two passes per cube:

- **Pass 1** — a guaranteed solution: the first solution of at most 22 moves
  (the baseline's answer). The entry is never left without an answer.
- **Pass 2** — a strictly shorter solution: the same two-phase search, capped
  at one move less than Pass 1, with `first: false` so it keeps searching
  after its first hit, until a fixed node budget (30,000,000 nodes per cube)
  is spent. The best solution found wins; if none is shorter, Pass 1 stands.

The node budget is fixed per cube, so the run is deterministic — the same
input always yields the same bytes — and the wall time is bounded by work,
never by the clock. The program never reads the time, the environment, or any
file outside `/bot`, `/input`, `/output` and `/tmp`.

## Results (practice set, kit scorer)

| | Score | Mean moves |
|---|---|---|
| House baseline (two-phase 1.0.0) | 564,967 | 21.8 |
| **This entry** | **662,198** | **19.5** |

+97,231 over the baseline. Wall time ~16 s locally for the whole set of 10
cubes (limit 60 s); two runs are byte-identical.

## Files

- `main.ts` — the entrypoint and search driver (this entry's own work).
- `solver/cube.mjs`, `solver/twophase.mjs` — Kociemba's two-phase algorithm
  as cubejs 1.3.2 implements it (MIT, see `solver/LICENSE` and
  `solver/NOTICE`), as provided in the competition kit.
- `LICENSE` — MIT.

## Run

```sh
mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22. JavaScript/TypeScript source only; no installs, no network.
