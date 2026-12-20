import { ALL_LEVELS } from "./all-levels";
import type { Level } from "./level";

/** The level after this one, or null after the last level. */
export function nextLevel(levelId: string): Level | null {
  const index = ALL_LEVELS.findIndex((level) => level.id === levelId);
  return ALL_LEVELS[index + 1] ?? null;
}
