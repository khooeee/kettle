import { ALL_LEVELS } from "./all-levels";
import type { Progress } from "./progress";

/** Whether the player has solved a puzzle where they choose the spot for each gate. */
export function knowsPlacing(progress: Progress): boolean {
  return ALL_LEVELS.some((level) => !level.guided && progress.starsFor(level.id));
}
