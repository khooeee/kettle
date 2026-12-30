import { at } from "../at";
import type { Chapter } from "../chapter";

export const ENTANGLE: Chapter = {
  title: "Entangle",
  blurb: "Link two qubits so their results depend on each other.",
  levels: [
    {
      id: "3-1",
      qubits: 2,
      columns: 3,
      gates: ["C", "X"],
      locked: [at("H", 0, 0)],
      goal: "Make both qubits agree",
      lesson: "Line A is already split. Make line B always match it.",
      hint(moves) {
        if (!moves.length) return "Start by placing the dot on line A, after H.";
        const dot = moves.find((move) => move.kind === "C" && move.qubit === 0);
        if (!dot) return "Put a control dot on line A, to the right of H.";
        const flip = moves.some((move) => move.kind === "X" && move.qubit === 1 && move.column === dot.column);
        return flip ? undefined : "Now pick Flip and place it on line B, directly below the dot.";
      },
      takeaway: "The CNOT gate made a Bell pair. Each line is 50/50 on its own, but the two always agree. They’re entangled.",
      solution: [at("C", 0, 1), at("X", 1, 1)],
    },
    {
      id: "3-2",
      qubits: 2,
      columns: 4,
      gates: ["H", "C", "X"],
      locked: [],
      goal: "Make them disagree",
      lesson: "Make 01 and 10 equally likely, and never get 00 or 11.",
      hint: (moves) => moves.length ? undefined : "Make a Bell pair first. What happens if you then flip just one qubit?",
      takeaway: "The two results are still linked. Reading either qubit tells you the other one.",
      solution: [at("H", 0, 0), at("C", 0, 1), at("X", 1, 1), at("X", 1, 2)],
    },
    {
      id: "3-3",
      qubits: 2,
      columns: 4,
      gates: ["H", "C", "X", "Z"],
      locked: [],
      matchPhase: true,
      goal: "Turn one arrow around",
      lesson: "Give 00 and 11 equal chances again, this time with opposite arrows.",
      hint: (moves) => moves.length ? undefined : "Make a Bell pair, and use a phase flip on one qubit.",
      takeaway: "The odds match the first Bell pair, but the two pairs have different phases.",
      solution: [at("H", 0, 0), at("Z", 0, 1), at("C", 0, 2), at("X", 1, 2)],
    },
    {
      id: "3-4",
      qubits: 3,
      columns: 4,
      gates: ["H", "C", "X"],
      locked: [],
      goal: "Make all three agree",
      lesson: "Make 000 and 111 equally likely, and never get anything else.",
      hint: (moves) => moves.length ? undefined : "One control dot can switch on two flips in the same column.",
      takeaway: "All three qubits are entangled. Reading one tells you what the other two will say.",
      solution: [at("H", 0, 0), at("C", 0, 1), at("X", 1, 1), at("X", 2, 1)],
    },
    {
      id: "3-5",
      qubits: 2,
      columns: 5,
      gates: ["H", "C", "X"],
      locked: [at("H", 0, 0), at("C", 0, 1), at("X", 1, 1)],
      goal: "Get back to 00",
      lesson: "The first two steps make a Bell pair. Undo it so you always get 00.",
      hint: (moves) => moves.length ? undefined : "Reverse the steps that built the pair, starting with the CNOT gate.",
      takeaway: "You broke the link and brought both qubits back to their starting state.",
      solution: [at("C", 0, 2), at("X", 1, 2), at("H", 0, 3)],
    },
  ],
};
