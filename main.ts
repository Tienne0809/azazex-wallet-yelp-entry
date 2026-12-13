// One-line entry: a tired wallet's Yelp review of the person who keeps emptying it.
// Deterministic, standard library only, no network. Writes the line plus a
// trailing newline to /output/entry.txt, falling back to ./output/entry.txt
// when /output is not writable (local runs outside the grader container).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "★☆☆☆☆ Would not be carried again: drained by Friday on gas-station sushi, a fourth streaming service and a $9 candle called Serenity, then patted flat like that's a refill.";

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}

try {
  writeEntry("/output");
} catch {
  writeEntry(join(process.cwd(), "output"));
}
