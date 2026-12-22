// The printer speaks for itself: one excuse, first person, petty.
// It read the cover letter, found the claim, and chose the exact
// spot where the claim collapses — the typo in the applicant's own
// name. Deterministic: the same 101-character line on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I read your cover letter. You claim 'attention to detail,' so I stopped at the typo in your own name.";

if (excuse.length > 160 || excuse.includes("\n")) {
  throw new Error("entry must be one line of at most 160 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
