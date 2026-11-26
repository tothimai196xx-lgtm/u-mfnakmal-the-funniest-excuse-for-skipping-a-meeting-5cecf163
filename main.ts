// Mandatory Optional — The Funniest Excuse for Skipping a Meeting
// Writes a single razor-sharp one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Won't be there — the invite says 'optional but mandatory', so I'm exercising my mandatory right to optionally not attend.";

// Write exactly one line, no trailing newline: the gate counts every
// character in /output/entry.txt toward the 200-character cap, so the
// file must hold the excuse and nothing else.
const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
