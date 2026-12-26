import type { GateKind } from "../quantum/gate-kind";

interface GateStyle {
  name: string;
  symbol: string;
  color: string;
  about: string;
  /** A sentence giving the name used outside the game. */
  realName: string;
}

export const GATE_STYLE: Record<GateKind, GateStyle> = {
  X: {
    name: "Flip", symbol: "X", color: "#6346cc",
    about: "Swap 0 and 1.",
    realName: "Its real name is the X gate. It’s also called the NOT gate.",
  },
  H: {
    name: "Split", symbol: "H", color: "#16706e",
    about: "Split a 0 or 1 evenly. Two H gates in a row undo each other.",
    realName: "Its real name is the Hadamard gate, or H gate for short.",
  },
  Y: {
    name: "Flip + turn", symbol: "Y", color: "#b34832",
    about: "Swap 0 and 1 and turn their arrows in opposite directions.",
    realName: "Its real name is the Y gate, or Pauli-Y gate.",
  },
  Z: {
    name: "Phase flip", symbol: "Z", color: "#b43668",
    about: "Turn the arrow for 1 halfway around without changing the chances.",
    realName: "Its real name is the Z gate, or Pauli-Z gate.",
  },
  S: {
    name: "Quarter turn", symbol: "S", color: "#9c467f",
    about: "Turn the arrow for 1 a quarter turn.",
    realName: "Its real name is the S gate. Some books call it the phase gate.",
  },
  T: {
    name: "Eighth turn", symbol: "T", color: "#715192",
    about: "Turn the arrow for 1 an eighth of a turn.",
    realName: "Its real name is the T gate.",
  },
  C: {
    name: "Control", symbol: "●", color: "#282542",
    about: "Only run other gates in this column when this qubit is 1. Measurements always run.",
    realName: "A control dot and a Flip in the same column make a CNOT gate, short for controlled-NOT.",
  },
  M: {
    name: "Measure", symbol: "M", color: "#38608a",
    about: "Read this qubit here. The chart combines all possible readings.",
    realName: "Its real name is measurement. It isn’t technically a gate, because it can’t be undone.",
  },
};
