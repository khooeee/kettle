import type { Placement } from "../quantum/placement";
import type { Board } from "./board";

/**
 * A puzzle. The target is whatever the reference solution produces, so no level
 * needs hand-computed numbers, and the solution's gate count is par.
 */
export interface Level extends Board {
  id: string;
  goal: string;
  /** The problem to solve, shown under the goal. How to solve it belongs in a hint. */
  lesson: string;
  takeaway: string;
  /** Let the player measure their circuit from the solved message. */
  tryMeasuring?: boolean;
  /** Introduce gates one at a time on a single wire before teaching placement. */
  guided?: { hint: string; retry: string };
  /** Called with no moves for the opening hint. Return nothing to describe the selected gate instead. */
  hint?: (moves: readonly Placement[]) => string | undefined;
  solution: Placement[];
  /** Also require the phase arrows to match, not just the bars. */
  matchPhase?: boolean;
}
