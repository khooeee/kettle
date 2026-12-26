/** A chance as a percentage with at most one decimal place. */
export function percent(p: number): string {
  return `${Math.round(p * 1000) / 10}%`;
}
