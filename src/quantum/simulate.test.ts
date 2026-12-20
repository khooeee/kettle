import { describe, expect, it } from "vitest";
import { at } from "../game/at";
import { Circuit } from "./circuit";
import { finalState } from "./final-state";
import type { Placement } from "./placement";

const run = (qubits: number, gates: Placement[]) => finalState(Circuit.build(qubits, 6, [], gates));
const close = (actual: number[], expected: number[]) =>
  actual.forEach((p, i) => expect(p).toBeCloseTo(expected[i], 9));

describe("simulate", () => {
  it("starts at 0 and X flips it", () => {
    close(run(1, []).probabilities(), [1, 0]);
    close(run(1, [at("X", 0, 0)]).probabilities(), [0, 1]);
  });

  it("reads the top qubit first", () => {
    close(run(2, [at("X", 1, 0)]).probabilities(), [0, 1, 0, 0]);
  });

  it("H twice returns to 0", () => {
    close(run(1, [at("H", 0, 0), at("H", 0, 1)]).probabilities(), [1, 0]);
  });

  it("H Z H acts like X", () => {
    close(run(1, [at("H", 0, 0), at("Z", 0, 1), at("H", 0, 2)]).probabilities(), [0, 1]);
  });

  it("builds a Bell pair from H and a controlled X", () => {
    close(run(2, [at("H", 0, 0), at("C", 0, 1), at("X", 1, 1)]).probabilities(), [0.5, 0, 0, 0.5]);
  });

  it("one control drives every gate in its step", () => {
    const ghz = run(3, [at("H", 0, 0), at("C", 0, 1), at("X", 1, 1), at("X", 2, 1)]);
    close(ghz.probabilities(), [0.5, 0, 0, 0, 0, 0, 0, 0.5]);
  });

  it("shows phase in the amplitudes", () => {
    const minus = run(1, [at("H", 0, 0), at("Z", 0, 1)]).amplitudes()!;
    expect(minus[0].re).toBeCloseTo(Math.SQRT1_2, 9);
    expect(minus[1].re).toBeCloseTo(-Math.SQRT1_2, 9);
  });

  it("measuring mid-circuit destroys interference", () => {
    const state = run(1, [at("H", 0, 0), at("M", 0, 1), at("H", 0, 2)]);
    close(state.probabilities(), [0.5, 0.5]);
    expect(state.purity()).toBeCloseTo(0.5, 9);
    expect(state.amplitudes()).toBeNull();
  });

  it("measuring a definite qubit leaves it pure", () => {
    expect(run(1, [at("X", 0, 0), at("M", 0, 1)]).amplitudes()).not.toBeNull();
  });
});
