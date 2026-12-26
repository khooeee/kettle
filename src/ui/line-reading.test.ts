import { expect, it } from "vitest";
import { lineReading } from "./line-reading";

it("words certain, even and uneven chances", () => {
  expect([0, 1, 0.5, 0.5 + 1e-12, 0.146447].map(lineReading)).toEqual(["always 0", "always 1", "50/50", "50/50", "14.6% for 1"]);
});
