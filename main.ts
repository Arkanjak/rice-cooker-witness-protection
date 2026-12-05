// What Your Rice Cooker Has Been Waiting to Say
// One line, in the voice of the appliance that has watched the kitchen for years.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Four nights straight you've reheated the same rice — I'm not your cooker anymore, I'm running its witness protection.";

function outputPath(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv) return join(fromEnv, "entry.txt");
  return "/output/entry.txt";
}

function main(): void {
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`line length ${LINE.length} outside 1..140`);
  }
  const target = outputPath();
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, LINE + "\n", "utf8");
  } catch {
    const here = dirname(fileURLToPath(import.meta.url));
    const fallback = join(here, "output", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, LINE + "\n", "utf8");
  }
  console.log(LINE);
}

main();
