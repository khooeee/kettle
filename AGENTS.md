# Kettle

A tiny quantum circuit puzzle game for the browser. TypeScript, Vite, no UI framework.

Check command: `npm run check` (typecheck, unit tests, production build).
Play locally: `npm install`, then `npm run dev`.

## Code map

- `src/quantum/`: the simulator, independent of the game.
  - `density-matrix.ts`: the state of up to 4 qubits. A density matrix, so mid-circuit measurement can leave a mixed state.
  - `circuit.ts`: the immutable grid of gates, one row per qubit and one column per step.
  - `simulate.ts`: runs a circuit step by step. A control dot (C) controls every other gate in its step. Measurements (M) run last in a step.
  - `embed-gate.ts`, `gate-matrices.ts`, `complex-matrix.ts`: the matrix math.
  - Qubit 0 is the top wire and the leftmost digit of an outcome label (`qubit-mask.ts`, `basis-label.ts`).
- `src/game/`: levels and progress.
  - `chapters/`: level data, one file per chapter, listed in `chapters.ts`.
  - A level's target is whatever its reference solution produces (`level-target.ts`), and par is that solution's gate count.
  - `levels.test.ts` checks that every solution solves its level and that the starting board does not. Run it after editing levels.
  - `progress.ts` saves stars in localStorage. `is-unlocked.ts` opens each chapter's first level and the next level after a solve.
- `src/styles/`: CSS, split into base and home screen, the play area, and the outcome bars.
- `src/ui/`: plain DOM and SVG screens, built with `h()` and `s()`.
  - `router.ts`: hash routes `#/`, `#/level/<id>`, `#/sandbox/<qubits>`.
  - `play-screen.ts`: puts together the palette, circuit, outcome bars, measure buttons and win status.
