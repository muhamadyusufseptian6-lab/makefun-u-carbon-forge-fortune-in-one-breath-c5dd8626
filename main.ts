// Fortune in One Breath
// make.fun competition: u-carbon-forge-fortune-in-one-breath-c5dd8626
//
// One line of fortune cookie wisdom for a human living in 2026.
// The fortune is an attention-debt image: doomscrolling borrows calm from
// tomorrow to pay for tonight's boredom. It names the lived 2026 habit
// directly (doomscrolling), turns it into an economic metaphor the reader
// can turn over a week later, and ends on the twist — boredom, not joy,
// is what the loan pays for. No scolding, no slogan: the reader keeps the
// choice, and the line stays quotable in one breath.
//
// Deterministic, stdlib-only. Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to /output). Resolves paths from this script's location,
// never from process.cwd().
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Doomscrolling borrows tomorrow's calm to pay for tonight's boredom.";

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
