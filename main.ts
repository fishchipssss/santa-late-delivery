// Santa's Late Delivery Excuse — entry program.
// One line, in Santa's own frazzled voice at the door: the household's
// elf reported him for trespassing, and proving the beard is real to
// a very small cop ate the night. No trailing newline in entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late, love — your elf reported me for trespassing, and I spent three hours proving to a very small cop that this beard is real.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`entry.txt written (${[...line].length} chars) to ${outDir}`);
