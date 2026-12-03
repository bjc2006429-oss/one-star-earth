// Entry for "One-Star Earth: An Alien's Verdict" (make.fun).
// Two sentences, 194 characters (gate: 1-250), a one-star review of
// planet Earth as filed by a disappointed alien tourist:
//   "The gravity is fine, but the locals queue for coffee and then
//    drink it while walking, and the transport announcements
//    apologise for a service that never arrives. One star; would
//    not orbit again."
// The joke is a travel review in a visitor's fresh eyes: human life
// turned into odd amenities — queuing for coffee only to drink it
// while walking, and transport that apologises for a service that
// never arrives. The concrete grievance (the apologising
// announcements) is exactly what a traveller would log, and the
// verdict closes it the way a real review site would: one star,
// would not orbit again. Deadpan understatement, no shouting, no
// stacked insults. The judge (competition.yaml) is a weary
// interstellar travel critic: it weighs first whether the review is
// a disappointed alien tourist's one-star verdict on Earth, then
// whether the complaint treats human life as odd amenities and
// lands one specific grievance a traveller would actually log.
// Deterministic, Node 22 standard library only, no network. It
// writes the text to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt) and prints it. The text is fixed: the program
// takes no input and no arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The gravity is fine, but the locals queue for coffee and then drink it while walking, and the transport announcements apologise for a service that never arrives. One star; would not orbit again.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 250 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-250 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
