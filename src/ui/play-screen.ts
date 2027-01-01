import type { Board } from "../game/board";
import { HIDDEN_PHASE } from "../game/chapters/hidden-phase";
import { isSolved } from "../game/is-solved";
import { knowsPlacing } from "../game/knows-placing";
import type { Level } from "../game/level";
import { levelTarget } from "../game/level-target";
import type { Progress } from "../game/progress";
import { starRating } from "../game/star-rating";
import { Circuit } from "../quantum/circuit";
import type { DensityMatrix } from "../quantum/density-matrix";
import type { GateKind } from "../quantum/gate-kind";
import { sampleOutcome } from "../quantum/sample-outcome";
import { simulate } from "../quantum/simulate";
import { circuitView } from "./circuit-view";
import { explorePanel } from "./explore-panel";
import { gatePalette } from "./gate-palette";
import { GATE_STYLE } from "./gate-style";
import { h } from "./h";
import { icon } from "./icon";
import { lightbulb } from "./lightbulb";
import { outcomeBars } from "./outcome-bars";
import { phasePrimer } from "./phase-primer";
import { screenHeader } from "./screen-header";
import { shotControls } from "./shot-controls";
import { solvedMessage } from "./solved-message";

export function playScreen(board: Board, level: Level | null, progress: Progress): HTMLElement {
  const game = h("div", { class: "game" });
  const aboutPhase = !!level && (!!level.matchPhase || HIDDEN_PHASE.levels.includes(level));
  const phaseLesson = level === HIDDEN_PHASE.levels[0];
  const root = h("main", { class: level ? "play" : "play sandbox" },
    screenHeader(level, board.qubits),
    phaseLesson && phasePrimer(),
    game,
  );
  const guided = !!level?.guided;
  const target = level ? levelTarget(level) : null;
  const start = Circuit.build(board.qubits, board.columns, board.locked);
  const tally = new Array<number>(1 << board.qubits).fill(0);

  let circuit = start;
  let assisted = false;
  let tool: GateKind = board.gates[0];
  let inspect: number | null = null;
  let lastShot: number | null = null;
  let exploring = true;
  let phaseHelpOpen = false;
  let previous: DensityMatrix | null = null;

  function viewStep(step: number | null) {
    inspect = step;
    tally.fill(0);
    lastShot = null;
    render();
  }

  function edit(next: Circuit, withSolution = false) {
    circuit = next;
    assisted = withSolution;
    viewStep(null);
  }

  function solve() {
    if (!level) return;
    edit(Circuit.build(board.qubits, board.columns, board.locked, level.solution), true);
  }

  function render() {
    const states = simulate(circuit);
    const final = states[states.length - 1];
    const shown = inspect === null ? final : states[inspect + 1];
    const solved = level !== null && target !== null && isSolved(level, final, target);
    const moves = circuit.playerGates();
    const used = moves.length;
    if (level && solved) progress.record(level.id, assisted ? 1 : starRating(used, level.solution.length));

    const steps = guided ? board.locked.length + used : board.columns;
    const palette = gatePalette(board.gates, guided ? null : tool, (kind) => {
      if (guided) return edit(circuit.place(steps, 0, kind));
      tool = kind;
      render();
    }, guided && steps === board.columns);

    const editor = h("section", { class: "editor" },
      h("div", { class: "section-head" },
        h("h2", {}, "Your circuit"),
        used ? h("button", {
          id: "reset", class: "quiet",
          onclick: () => edit(guided ? circuit.remove(steps - 1, 0) : start),
        }, icon("reset", 16), guided ? "Undo" : "Reset") : null,
      ),
      circuitView(circuit, {
        guided, steps, tool, inspect, end: final,
        onSlot: (col, q) => edit(circuit.cell(col, q) ? circuit.remove(col, q) : circuit.place(col, q, tool)),
      }),
      palette,
      !level ? h("p", { class: "note" }, "Pick a gate, then tap a +. Steps run left to right. Tap a gate you placed to remove it.") : null,
      !level ? h("p", { class: "note" }, `${GATE_STYLE[tool].about} ${GATE_STYLE[tool].realName}`) : null,
    );
    const outcomes = outcomeBars(shown, {
      target: inspect === null ? target : null,
      inspect,
      onEnd: () => viewStep(null),
      matchPhase: !!level?.matchPhase,
      showPhase: !level || aboutPhase,
      previous,
    });

    previous = shown;
    const shots = () => shotControls({
      qubits: board.qubits,
      tally,
      lastShot,
      onShoot: (times) => {
        const probs = shown.probabilities();
        for (let i = 0; i < times; i++) tally[(lastShot = sampleOutcome(probs))]++;
        render();
      },
      onClear: () => viewStep(inspect),
    });

    const panel = h("div", { class: "board" }, editor, outcomes,
      !level && explorePanel({
        open: exploring, steps, inspect,
        shots: shots(),
        onToggle: () => {
          exploring = !exploring;
          if (!exploring && inspect !== null) viewStep(null);
          else render();
        },
        onView: viewStep,
      }),
      level && (solved ? solvedMessage(level, used, level.tryMeasuring ? shots() : null, assisted) : lightbulb({
        level, moves, tool,
        knowsPlacing: knowsPlacing(progress),
        onSolve: solve,
        phaseHelp: aboutPhase && !phaseLesson
          ? { open: phaseHelpOpen, onToggle: () => { phaseHelpOpen = !phaseHelpOpen; render(); } }
          : null,
      })),
    );

    // Preserve keyboard focus and the position of wide circuits across moves.
    const focused = game.contains(document.activeElement) ? document.activeElement?.id : null;
    const scroll = game.querySelector(".circuit-scroll")?.scrollLeft ?? 0;
    game.replaceChildren(panel);
    editor.querySelector(".circuit-scroll")!.scrollLeft = scroll;
    if (focused) {
      const next = game.querySelector<HTMLElement>(`#${focused}:not(:disabled)`)
        ?? game.querySelector<HTMLElement>(".primary, .gate-button:not(:disabled), #reset");
      next?.focus({ preventScroll: true });
    }
  }

  render();
  return root;
}
