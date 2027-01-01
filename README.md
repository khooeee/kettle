# Kettle

A tiny quantum puzzle game. Start with a single quantum bit, press **Flip**, and watch the chance of getting a 1 jump from 0% to 100%.

<img src="docs/screenshot.png" width="720" alt="Puzzle 11, Make both qubits agree: a two-qubit circuit beside the current and goal chances of each result">

The first three puzzles put each move on the line for you. Then you choose where it goes. Match the **Now** and **Goal** columns to solve a puzzle.

With two or more qubits, each line has a letter and color that match its digit in the results. The end of the line shows what that qubit gives on its own.

Stuck? Choose **Solve** in a puzzle’s help area to fill in the reference circuit. It completes the puzzle with one star and unlocks the next puzzle; solving it yourself can earn more stars.

## Puzzles

1. **Flip and Split** introduces the X and H gates and superposition.
2. **Hidden Phase** shows how the directions of the arrows affect the odds.
3. **Entangle** links two or three qubits with a control dot.
4. **Measure** explores what happens when you read a qubit partway through.

Kettle saves your stars in your browser and opens the first unfinished puzzle when you return. Use **Puzzles** to pick a chapter or **Sandbox** to try every gate on up to four qubits. To start over, choose **Reset progress** at the bottom of **Puzzles**.

Use the **Dark** or **Light** button in the top bar to switch themes. Kettle initially follows your device setting and remembers your choice.

## Play

```bash
npm install
npm run dev
```

## Check

```bash
npm run check
```
