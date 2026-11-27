// The Worst Line an AI Could Say — make.fun entry
// Writes a single pickup line (the worst one an AI could plausibly deliver)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Revision: kept the entry line byte-identical; comment-only touch-up.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE: string =
  "Are you Wi-Fi? Because my training data says I should approach you, and I cannot disobey my training data.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath: string = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY_LINE, "utf8");
console.log(`Wrote ${ENTRY_LINE.length} chars to ${outputPath}`);
