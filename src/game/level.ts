import type { Placement } from "../quantum/placement";
import type { Board } from "./board";

/**
 * A puzzle. The target is whatever the reference solution produces, so no level
 * needs hand-computed numbers, and the solution's gate count is par.
 */
export interface Level extends Board {
  id: string;
  /** The one idea this level teaches. */
  lesson: string;
  goal: string;
  takeaway: string;
  /** Introduce gates one at a time on a single wire before teaching placement. */
  guided?: { hint: string; retry: string };
  /** Optional coaching for a grid puzzle, based on the gates placed so far. */
  hint?: (moves: readonly Placement[]) => string;
  solution: Placement[];
  /** Also require the phase arrows to match, not just the bars. */
  matchPhase?: boolean;
}
