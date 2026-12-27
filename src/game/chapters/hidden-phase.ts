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
      goal: "Flip the arrow for 1",
      lesson: "So far you’ve only changed the chances. Phase flip (Z) changes something they don’t show: the phase.",
      hint(moves) {
        if (!moves.length) return "Start with Split (H) in the first spot. Which way do the two arrows point?";
        const splits = moves.filter((move) => move.kind === "H");
        if (!splits.length) return "There’s no arrow to turn while 1 has a 0% chance. Try Split before Phase flip.";
        if (splits.length > 1) return "You only need one Split for this puzzle. Try keeping just the first one.";
        if (splits[0].column === this.columns - 1) return "Leave a spot after Split so you can turn the arrow for 1.";
        if (moves.length === this.columns) return "Two phase flips undo each other. Try removing one.";
        return "After Split, both arrows point right. Place Phase flip (Z) in the next spot and watch the arrow for 1.";
      },
      takeaway: "Z turned the arrow for 1 from right to left. Both chances stayed at 50%, so measuring now can’t show the difference.",
      solution: [at("H", 0, 0), at("Z", 0, 1)],
    },
    {
      id: "2-2",
      qubits: 1,
      columns: 3,
      gates: ["H", "Z"],
      locked: [],
      goal: "Get a 1 without X",
      lesson: "Make 1 certain using only Split and Phase flip. You can use either gate more than once.",
      hint(moves) {
        if (moves.length < this.columns) return;
        if (moves[0].kind === "Z") return "Your first phase flip had no arrow for 1 to turn.";
        if (moves[1].kind === "H") return "The first two Splits undid each other and brought you back to 0.";
        return "Two phase flips in a row turn the arrow right back where it started.";
      },
      takeaway: "With matching arrows, the second Split gives 0. With opposite arrows, the paths to 0 cancel out and you always get 1.",
      solution: [at("H", 0, 0), at("Z", 0, 1), at("H", 0, 2)],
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
