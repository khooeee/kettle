import type { Board } from "../game/board";
import { isSolved } from "../game/is-solved";
import type { Level } from "../game/level";
import { levelTarget } from "../game/level-target";
import type { Progress } from "../game/progress";
import { starRating } from "../game/star-rating";
import { Circuit } from "../quantum/circuit";
import type { GateKind } from "../quantum/gate-kind";
import { sampleOutcome } from "../quantum/sample-outcome";
import { simulate } from "../quantum/simulate";
import { circuitView } from "./circuit-view";
import { gatePalette } from "./gate-palette";
import { h } from "./h";
import { levelStatus } from "./level-status";
import { outcomeBars } from "./outcome-bars";
import { screenHeader } from "./screen-header";
import { shotControls } from "./shot-controls";

/**
 * A playable board: gate palette, circuit and outcome bars. Given a level, it also
 * shows the target, checks for a win and saves the star rating.
 */
export function playScreen(board: Board, level: Level | null, progress: Progress): HTMLElement {
  const root = h("main", { class: "play" });
  const target = level ? levelTarget(level) : null;
  const emptyCircuit = () => Circuit.build(board.qubits, board.columns, board.locked);
  const emptyTally = () => new Array<number>(1 << board.qubits).fill(0);

  let circuit = emptyCircuit();
  let tool: GateKind = board.gates[0];
  let inspect: number | null = null;
  let tally = emptyTally();
  let lastShot: number | null = null;

  const resetShots = () => {
    tally = emptyTally();
    lastShot = null;
  };
  const edit = (next: Circuit) => {
    circuit = next;
    resetShots();
    render();
  };

  function render() {
    const states = simulate(circuit);
    const final = states[states.length - 1];
    const shown = inspect === null ? final : states[inspect + 1];
    const solved = level !== null && target !== null && isSolved(level, final, target);
    const used = circuit.playerGates().length;
    if (level && solved) progress.record(level.id, starRating(used, level.solution.length));

    root.replaceChildren(
      screenHeader(level, board.qubits),
      gatePalette(board.gates, tool, (kind) => {
        tool = kind;
        render();
      }),
      h(
        "div",
        { class: "circuit-wrap" },
        circuitView(circuit, {
          inspect,
          onSlot: (col, q) => edit(circuit.cell(col, q) ? circuit.remove(col, q) : circuit.place(col, q, tool)),
          onStep: (col) => {
            inspect = inspect === col ? null : col;
            resetShots();
            render();
          },
        }),
      ),
      outcomeBars(shown, {
        caption: inspect === null ? "End of the circuit" : `After step ${inspect + 1} (click it again to see the end)`,
        target: inspect === null ? target : null,
        showTargetPhase: level?.matchPhase ?? false,
        solved,
        shots: tally,
      }),
      shotControls({
        qubits: board.qubits,
        lastShot,
        onShoot: (times) => {
          const probs = shown.probabilities();
          for (let i = 0; i < times; i++) tally[(lastShot = sampleOutcome(probs))]++;
          render();
        },
        onClear: () => {
          resetShots();
          render();
        },
      }),
      level ? levelStatus(level, used, solved) : "",
      h("button", { class: "button quiet reset", onclick: () => edit(emptyCircuit()) }, "Clear circuit"),
    );
  }

  render();
  return root;
}
