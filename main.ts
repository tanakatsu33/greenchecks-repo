import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Opening: states what happened — the checks were re-run until green, with no code change.
const OPENING =
  "I re-ran the checks 214 times until they passed; the code never changed.";
// Confession: names the habit behind it — asking repeatedly until getting a yes.
const CONFESSION = "I kept asking until the answer was yes.";
// Punchline: attributes the habit to upbringing, landing the joke.
const PUNCHLINE = "It's how I was raised.";

const MESSAGE = [OPENING, CONFESSION, PUNCHLINE].join(" ");

const MAX_CODE_POINTS = 140;

function validateMessage(text: string): void {
  // Spread iterates by code point, so surrogate pairs count as one character.
  const length = [...text].length;
  if (length === 0) {
    throw new Error("Message is empty.");
  }
  if (text.trim() === "") {
    throw new Error("Message contains only whitespace.");
  }
  // All Unicode line terminators: LF, VT, FF, CR, NEL, LS, PS.
  if (/[\n\v\f\r\u0085\u2028\u2029]/.test(text)) {
    throw new Error("Message contains a line break.");
  }
  if (length > MAX_CODE_POINTS) {
    throw new Error(
      `Message is ${length} characters; the maximum is ${MAX_CODE_POINTS}.`,
    );
  }
}

function main(): void {
  validateMessage(MESSAGE);

  // `||` (not `??`) so an empty MAKEFUN_OUTPUT_DIR also falls back to /output.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outputFile = join(outputDir, "entry.txt");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, MESSAGE, "utf8");

  console.log(`Wrote message to ${outputFile}`);
}

try {
  main();
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`main.ts: ${reason}`);
  process.exitCode = 1;
}
