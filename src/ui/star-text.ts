/** Stars as text, filled then empty: 2 → "★★☆". */
export function starText(stars: number): string {
  return "★".repeat(stars) + "☆".repeat(3 - stars);
}
