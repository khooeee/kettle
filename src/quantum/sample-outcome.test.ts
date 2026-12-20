import { expect, it } from "vitest";
import { sampleOutcome } from "./sample-outcome";

it("picks outcomes by probability", () => {
  expect(sampleOutcome([0.5, 0, 0, 0.5], () => 0.2)).toBe(0);
  expect(sampleOutcome([0.5, 0, 0, 0.5], () => 0.7)).toBe(3);
  expect(sampleOutcome([0, 1 - 1e-12], () => 0.999999999999999)).toBe(1);
});
