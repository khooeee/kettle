import type { Level } from "../game/level";
import { newGates } from "../game/new-gates";
import type { GateKind } from "../quantum/gate-kind";
import type { Placement } from "../quantum/placement";
import { GATE_STYLE } from "./gate-style";
import { h } from "./h";
import { icon } from "./icon";
import { phaseExplanation } from "./phase-explanation";

interface Options {
  level: Level;
  moves: Placement[];
  tool: GateKind;
  /** Whether the player has already solved a puzzle by placing gates on the grid. */
  knowsPlacing: boolean;
  /** Fills in the reference solution when the player is stuck. */
  onSolve: () => void;
  /** Offers the phase explanation beside the message. */
  phaseHelp: { open: boolean; onToggle: () => void } | null;
}

/** The one place for help while a puzzle is unsolved. It shows what matters for the next move. */
export function lightbulb(options: Options): HTMLElement {
  const { phaseHelp } = options;
  return h("div", { class: "feedback help" },
    icon("bulb", 26),
    h("div", { class: "message", role: "status" }, ...(options.moves.length ? [nextMove(options)] : firstMove(options))),
    phaseHelp && h("button", {
      id: "phase-help", class: "quiet", "aria-expanded": String(phaseHelp.open), onclick: phaseHelp.onToggle,
    }, "What’s a phase?", icon("down", 16)),
    h("button", { id: "solve", class: "quiet", onclick: options.onSolve }, "Solve"),
    phaseHelp?.open && phaseExplanation(),
  );
}

function firstMove({ level, tool, knowsPlacing }: Options): HTMLElement[] {
  const hint = level.guided?.hint ?? level.hint?.([]);
  const messages = newGates(level).map((kind) => message(`${GATE_STYLE[kind].name} is new.`, GATE_STYLE[kind].realName, hint));
  if (!messages.length && hint) messages.push(message(null, hint));
  if (!level.guided && !knowsPlacing) {
    messages.push(message(null, "Pick a gate, then tap a + to place it. Tap it again to remove it."));
  }
  return messages.length ? messages : [describe(tool)];
}

function nextMove({ level, moves, tool }: Options): HTMLElement {
  if (level.guided) {
    const full = moves.length === level.columns - level.locked.length;
    return message(null, full ? "Out of space? Undo your last move to try a different gate." : level.guided.retry);
  }
  const hint = level.hint?.(moves);
  return hint ? message(null, hint) : describe(tool);
}

function describe(tool: GateKind): HTMLElement {
  return message(`${GATE_STYLE[tool].name}.`, GATE_STYLE[tool].about);
}

function message(title: string | null, ...sentences: (string | undefined)[]): HTMLElement {
  return h("p", {}, title && h("strong", {}, `${title} `), sentences.filter(Boolean).join(" "));
}
