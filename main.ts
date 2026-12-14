// The Honest Excuse — make.fun entry.
// Writes exactly one line to /output/entry.txt (OUTPUT_DIR overrides the
// directory for local verification; the harness uses the default).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "Honestly? I forgot it existed until your 'just checking in' ping, then did in one panicked hour what I'd told standup was 'nearly there' since Monday — it's done, and annoyingly, it's good.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
