import { describe, expect, it } from "vitest";
import { Circuit } from "../quantum/circuit";
import { finalState } from "../quantum/final-state";
import { ALL_LEVELS } from "./all-levels";
import { isSolved } from "./is-solved";
import { levelTarget } from "./level-target";

describe("levels", () => {
  it("have unique ids", () => {
    expect(new Set(ALL_LEVELS.map((l) => l.id)).size).toBe(ALL_LEVELS.length);
  });

  it("requires all three moves in the right order to get a certain 1 without X", () => {
    const level = ALL_LEVELS.find((l) => l.id === "2-2")!;
    const target = levelTarget(level);
    let boards = [Circuit.build(level.qubits, level.columns, level.locked)];
    for (let step = 0; step < level.columns; step++) {
      boards = boards.flatMap((board) => [board, ...level.gates.map((gate) => board.place(step, 0, gate))]);
    }
    const wins = boards.filter((board) => isSolved(level, finalState(board), target));
    expect(wins.map((board) => board.playerGates())).toEqual([level.solution]);
  });

  describe.each(ALL_LEVELS.map((level) => [level.id, level] as const))("%s", (_, level) => {
    const target = levelTarget(level);

    it("is solved by its reference solution using only offered gates", () => {
      expect(level.solution.length).toBeGreaterThan(0);
      for (const p of level.solution) expect(level.gates).toContain(p.kind);
      const solved = Circuit.build(level.qubits, level.columns, level.locked, level.solution);
      expect(solved.playerGates()).toHaveLength(level.solution.length);
      expect(isSolved(level, finalState(solved), target)).toBe(true);
    });

    it("is not solved by the starting board", () => {
      const start = Circuit.build(level.qubits, level.columns, level.locked);
      expect(isSolved(level, finalState(start), target)).toBe(false);
    });
  });
});
