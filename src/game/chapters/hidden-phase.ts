import { at } from "../at";
import type { Chapter } from "../chapter";

const H_SANDWICH = (last: number) => [at("H", 0, 0), at("H", 0, last)];

export const HIDDEN_PHASE: Chapter = {
  title: "Hidden Phase",
  blurb: "Discover how two identical sets of odds can change in different ways.",
  levels: [
    {
      id: "2-1",
      qubits: 1,
      columns: 3,
      gates: ["H", "Z"],
      locked: [],
      matchPhase: true,
      goal: "Point the arrows apart",
      lesson: "Split the chances 50/50, then turn the arrow for 1 around. Each arrow’s direction is called its phase.",
      takeaway: "Z changed the phase without changing the odds. The next puzzle shows why that matters.",
      solution: [at("H", 0, 0), at("Z", 0, 1)],
    },
    {
      id: "2-2",
      qubits: 1,
      columns: 3,
      gates: ["Z"],
      locked: H_SANDWICH(2),
      goal: "Get a 1 without a flip",
      lesson: "Two H gates usually undo each other. Try turning one arrow around before the second H brings the two paths back together.",
      takeaway: "The paths now cancel out for 0 and add up for 1. That’s interference at work.",
      solution: [at("Z", 0, 1)],
    },
    {
      id: "2-3",
      qubits: 1,
      columns: 4,
      gates: ["S"],
      locked: H_SANDWICH(3),
      goal: "Make 1 certain again",
      lesson: "This time you can only turn the arrow a quarter turn at a time. How many turns will point it the other way?",
      takeaway: "Two S gates make a half turn. That’s the same change as one Z gate.",
      solution: [at("S", 0, 1), at("S", 0, 2)],
    },
    {
      id: "2-4",
      qubits: 1,
      columns: 3,
      gates: ["S", "Z"],
      locked: H_SANDWICH(2),
      goal: "Make it 50/50 again",
      lesson: "No turn gives you 0. A half turn gives you 1. Find a turn that lands halfway between.",
      takeaway: "The arrows met at a right angle, so neither result got a boost.",
      solution: [at("S", 0, 1)],
    },
    {
      id: "2-5",
      qubits: 1,
      columns: 3,
      gates: ["T", "S", "Z"],
      locked: H_SANDWICH(2),
      goal: "Give 0 the edge",
      lesson: "Make 0 much more likely than 1. Choose a turn that gets the chances to match the goal.",
      takeaway: "The smaller turn left more of the two paths working together for 0.",
      solution: [at("T", 0, 1)],
    },
  ],
};
