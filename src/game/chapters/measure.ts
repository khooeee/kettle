import { at } from "../at";
import type { Chapter } from "../chapter";

export const MEASURE: Chapter = {
  title: "Measure",
  blurb: "See how reading a qubit mid-puzzle changes the result.",
  levels: [
    {
      id: "4-1",
      qubits: 1,
      columns: 3,
      gates: ["M"],
      locked: [at("H", 0, 0), at("H", 0, 2)],
      goal: "Break the interference",
      lesson: "Two H gates take you back to 0. Stop the second from undoing the first, so you end at 50/50.",
      hint: (moves) => moves.length ? undefined : "Place it between the H gates to read the qubit there.",
      takeaway: "The measurement settled the qubit on 0 or 1. The last H splits either one evenly.",
      solution: [at("M", 0, 1)],
    },
    {
      id: "4-2",
      qubits: 2,
      columns: 4,
      gates: ["M"],
      locked: [at("H", 0, 0), at("C", 0, 1), at("X", 1, 1), at("H", 0, 3), at("H", 1, 3)],
      goal: "Open up all four results",
      lesson: "The first two steps make a Bell pair. Make all four results equally likely.",
      hint: (moves) => moves.length ? undefined : "Read just one qubit before the final H gates.",
      takeaway: "Reading one half of the pair settles both qubits. The last two gates split them independently.",
      solution: [at("M", 0, 2)],
    },
    {
      id: "4-3",
      qubits: 2,
      columns: 4,
      gates: ["C", "X"],
      locked: [at("H", 0, 0), at("M", 0, 1)],
      goal: "Copy the first result",
      lesson: "Line A has already been read. Make line B agree with it so you always get 00 or 11.",
      takeaway: "These odds look like a Bell pair. Here you copied a result that was already settled, so there’s no entanglement.",
      solution: [at("C", 0, 2), at("X", 1, 2)],
    },
  ],
};
