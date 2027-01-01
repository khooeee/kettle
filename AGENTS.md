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
  - `chapters/`: level data, one file per chapter, listed in `chapters.ts`. `goal` and `lesson` state the problem. How to solve it goes in a hint, which can depend on the player's moves.
  - A level's target is whatever its reference solution produces (`level-target.ts`), and par is that solution's gate count.
  - `levels.test.ts` checks that every solution solves its level and that the starting board does not. Run it after editing levels.
  - `new-gates.ts` finds the gates a level offers for the first time. The lightbulb gives their real-world names from `gate-style.ts`.
  - `progress.ts` saves stars in localStorage. `is-unlocked.ts` opens each chapter's first level and the next level after a solve.
- `src/styles/` contains shared and menu styles, the puzzle layout, the phase explanation, the circuit, the line labels, the chance bars and `dark.css` for the dark theme.
- `src/ui/` builds the screens with plain DOM and SVG helpers.
  - `router.ts` opens the first unfinished puzzle at `#/`. Other routes include `#/puzzles`, `#/level/<id>` and `#/sandbox/<qubits>`.
  - `navigation.ts` is the top bar. Its Why Kettle? button opens `why-kettle.ts`, a note about the name, over the current screen. `theme.ts` provides the saved Light/Dark switch.
  - `level-select-screen.ts` lists every chapter's puzzles and saved stars, always in full. `reset-progress.ts` erases the stars after a confirmation.
  - `play-screen.ts` manages moves, step inspection, measurements and scoring. Guided levels append moves on one wire after any fixed starting gates. Other boards use the placement grid in `circuit-view.ts`.
  - `explore-panel.ts` is Measure and explore, which only the Sandbox has. A puzzle marked `tryMeasuring` puts the measuring buttons (`shot-controls.ts`) in its solved message instead.
  - Puzzle text has two places: the problem in `screen-header.ts` and help in `lightbulb.ts`, which shows one message at a time for the next move and offers Solve. `solved-message.ts` replaces the lightbulb after a win; helped solves earn one star.
  - `phase-explanation.ts` explains phase with waves. `phase-primer.ts` shows it above the board in the first Hidden Phase puzzle. The lightbulb links to it in the other puzzles about phase.
  - `line-style.ts` holds the letter and color that match a circuit line to its result digit. They appear only with two or more qubits. `line-reading.ts` words what each line gives on its own.
  - `outcome-bars.ts` compares the current chances with the goal. `phase-dial.ts` shows changes in arrow direction in Hidden Phase, puzzles requiring phase and Sandbox.
  - `play-screen.test.ts` uses Happy DOM to exercise the tutorial, saved progress and each solution through the controls.
