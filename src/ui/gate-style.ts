import type { GateKind } from "../quantum/gate-kind";

export interface GateStyle {
  name: string;
  symbol: string;
  color: string;
  about: string;
}

/** How each gate looks and how it is explained to the player. */
export const GATE_STYLE: Record<GateKind, GateStyle> = {
  H: {
    name: "Hadamard",
    symbol: "H",
    color: "#2f6fdb",
    about: "Splits 0 into an equal superposition of 0 and 1. Apply it twice and you're back where you started.",
  },
  X: { name: "Flip", symbol: "X", color: "#d9493f", about: "Swaps 0 and 1, like NOT." },
  Y: { name: "Flip + turn", symbol: "Y", color: "#e07b2a", about: "Swaps 0 and 1 and turns the arrows a quarter turn." },
  Z: { name: "Phase flip", symbol: "Z", color: "#7a4fd6", about: "Points the 1 arrow the opposite way. The bars don't change." },
  S: { name: "Quarter turn", symbol: "S", color: "#9a5fe0", about: "Turns the 1 arrow a quarter turn. Two S make a Z." },
  T: { name: "Eighth turn", symbol: "T", color: "#b47ce8", about: "Turns the 1 arrow an eighth turn. Two T make an S." },
  C: { name: "Control", symbol: "●", color: "#22262b", about: "The other gates in this step act only when this qubit is 1." },
  M: { name: "Measure", symbol: "M", color: "#5b6573", about: "Collapses the qubit to 0 or 1. Its arrow, and the phase, is lost." },
};
