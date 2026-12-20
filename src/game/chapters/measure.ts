import { at } from "../at";
import type { Chapter } from "../chapter";

export const MEASURE: Chapter = {
  title: "Measure",
  blurb: "Look at a qubit partway through and see what it costs.",
  levels: [
    {
      id: "4-1",
      title: "Collapse",
      qubits: 1,
      columns: 3,
      gates: ["M"],
      locked: [at("H", 0, 0), at("H", 0, 2)],
      lesson:
        "M measures a qubit. It becomes a plain 0 or 1 and its arrow is gone. With no phase left, there is nothing to interfere.",
      goal: "Break the interference: make 0 and 1 equally likely.",
      solution: [at("M", 0, 1)],
    },
    {
      id: "4-2",
      title: "Spooky",
      qubits: 2,
      columns: 4,
      gates: ["M"],
      locked: [at("H", 0, 0), at("C", 0, 1), at("X", 1, 1), at("H", 0, 3), at("H", 1, 3)],
      lesson:
        "Measuring one qubit of an entangled pair settles the other one too. Einstein called this spooky action at a distance.",
      goal: "Measure one qubit so all four outcomes become equally likely.",
      solution: [at("M", 0, 2)],
    },
    {
      id: "4-3",
      title: "Fake pair",
      qubits: 2,
      columns: 4,
      gates: ["C", "X"],
      locked: [at("H", 0, 0), at("M", 0, 1)],
      lesson:
        "Measure first, then copy, and the bars look just like a Bell pair. But the arrows are gone: these are two linked coins, not entangled qubits.",
      goal: "Make the qubits always agree.",
      solution: [at("C", 0, 2), at("X", 1, 2)],
    },
  ],
};
