import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const word = "apricity";

function validateWord(value: string): string {
  // Gate: exactly one real word, 1-280 characters, no whitespace.
  if (value.length === 0 || value.length > 280) {
    throw new Error(`word must be 1-280 characters, got ${value.length}`);
  }
  if (/\s/.test(value)) {
    throw new Error("word must be a single word with no whitespace");
  }
  return value;
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, validateWord(word), "utf8");
