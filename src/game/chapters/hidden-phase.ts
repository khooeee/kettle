import { at } from "../at";
import type { Chapter } from "../chapter";

const H_SANDWICH = (last: number) => [at("H", 0, 0), at("H", 0, last)];

export const HIDDEN_PHASE: Chapter = {
  title: "Hidden Phase",
  blurb: "Every outcome has an arrow. The bars show its length. Its direction, the phase, stays hidden until outcomes meet.",
  levels: [
    {
      id: "2-1",
      title: "Minus",
      qubits: 1,
      columns: 3,
      gates: ["H", "Z"],
      locked: [],
      matchPhase: true,
      lesson:
        "Under each bar is an arrow called the amplitude. The bar is the arrow's length squared. Z turns the 1 arrow to face the other way, so the bars stay put but the arrows change.",
      goal: "Match the bars and the arrows: 50/50, with the arrows pointing opposite ways.",
      solution: [at("H", 0, 0), at("Z", 0, 1)],
    },
    {
      id: "2-2",
      title: "Phase flip",
      qubits: 1,
      columns: 3,
      gates: ["Z"],
      locked: H_SANDWICH(2),
      lesson:
        "Phase matters when outcomes meet. The last H mixes the arrows: arrows pointing the same way add up, opposite arrows cancel.",
      goal: "Make the qubit 1 without an X.",
      solution: [at("Z", 0, 1)],
    },
    {
      id: "2-3",
      title: "Quarter turns",
      qubits: 1,
      columns: 4,
      gates: ["S"],
      locked: H_SANDWICH(3),
      lesson: "S turns the 1 arrow a quarter turn. Two quarter turns make a half turn.",
      goal: "Make the qubit 1.",
      solution: [at("S", 0, 1), at("S", 0, 2)],
    },
    {
      id: "2-4",
      title: "Halfway",
      qubits: 1,
      columns: 3,
      gates: ["S", "Z"],
      locked: H_SANDWICH(2),
      lesson: "A quarter turn leaves the arrows at right angles. They neither add up nor cancel.",
      goal: "Make 0 and 1 equally likely.",
      solution: [at("S", 0, 1)],
    },
    {
      id: "2-5",
      title: "Tilt",
      qubits: 1,
      columns: 3,
      gates: ["T", "S", "Z"],
      locked: H_SANDWICH(2),
      lesson: "T turns the 1 arrow an eighth turn. A small turn gives only a little interference.",
      goal: "Match the lopsided target.",
      solution: [at("T", 0, 1)],
    },
  ],
};
