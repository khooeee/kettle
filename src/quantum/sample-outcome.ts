/** Picks an outcome index at random, weighted by its probability. This is what a real measurement does. */
export function sampleOutcome(probabilities: number[], random: () => number = Math.random): number {
  let roll = random();
  for (let i = 0; i < probabilities.length; i++) {
    roll -= probabilities[i];
    if (roll < 0) return i;
  }
  // Rounding can leave a sliver of probability unspent; give it to the last possible outcome.
  for (let i = probabilities.length - 1; i >= 0; i--) if (probabilities[i] > 0) return i;
  return 0;
}
