import type { GateKind } from "../quantum/gate-kind";
import { ALL_LEVELS } from "./all-levels";
import type { Level } from "./level";

/** The gates this level offers that no earlier level does. */
export function newGates(level: Level): GateKind[] {
  const earlier = ALL_LEVELS.slice(0, ALL_LEVELS.indexOf(level));
  return level.gates.filter((kind) => !earlier.some((l) => l.gates.includes(kind)));
}
