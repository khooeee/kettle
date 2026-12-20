import type { GateKind } from "../quantum/gate-kind";

interface GateStyle {
  name: string;
  symbol: string;
  color: string;
  about: string;
}

export const GATE_STYLE: Record<GateKind, GateStyle> = {
  X: { name: "Flip", symbol: "X", color: "#6346cc", about: "Swap 0 and 1." },
  H: { name: "Split", symbol: "H", color: "#16706e", about: "Split a 0 or 1 evenly. Two H gates in a row undo each other." },
  Y: { name: "Flip + turn", symbol: "Y", color: "#b34832", about: "Swap 0 and 1 and turn their arrows in opposite directions." },
  Z: { name: "Phase flip", symbol: "Z", color: "#b43668", about: "Turn the arrow for 1 halfway around without changing the chances." },
  S: { name: "Quarter turn", symbol: "S", color: "#9c467f", about: "Turn the arrow for 1 a quarter turn." },
  T: { name: "Eighth turn", symbol: "T", color: "#715192", about: "Turn the arrow for 1 an eighth of a turn." },
  C: { name: "Control", symbol: "●", color: "#282542", about: "Only run other gates in this column when this qubit is 1. Measurements always run." },
  M: { name: "Measure", symbol: "M", color: "#38608a", about: "Read this qubit here. The chart combines all possible readings." },
};
