/** Three stars at or under par, two for up to two extra gates, one otherwise. */
export function starRating(gatesUsed: number, par: number): number {
  if (gatesUsed <= par) return 3;
  if (gatesUsed <= par + 2) return 2;
  return 1;
}
