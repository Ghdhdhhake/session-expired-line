// Session Expired: The One-Line Version That Hurts — make.fun entry.
//
// The contest asks for one original, funny, painful one-line rewrite of
// the "your session has expired, please log in again" notice. This entry
// gives the session a grudge: it sat there for 47 minutes while you
// forgot to click Save, got bored, and deleted your unsaved essay out
// of spite. The em dash splits the line in two — everything before it
// is the dull notice everyone recognizes, everything after it is the
// session turning on you. The punchline lands on the final words, and
// the "47 minutes" is long enough to have written something that
// mattered, so anyone who has lost work to a login screen winces.
//
// The sealed scorer only accepts 1 to 199 characters of UTF-8 text on
// exactly one line, so the asserts below enforce that gate before any
// file is written. The entry is 134 characters: no trailing newline.
//
// Writes the entry text to entry.txt in MAKEFUN_OUTPUT_DIR (default
// /output).

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Entry: the spiteful-session line — 134 characters, one line, inside
// the 1-199 gate; no trailing newline. If the line ever changes, update
// the count here too — the assert below is the real gatekeeper.
const ENTRY =
  "Your session has expired. Please log in again — it held your unsaved essay for 47 minutes, then got bored and deleted it out of spite.";

function writeEntry(): void {
  // One line means one line: no newline, carriage return, or tab
  // smuggled into the notice.
  if (!(ENTRY.length > 0 && ENTRY.length <= 199)) {
    throw new Error(`entry is ${ENTRY.length} chars, outside the 1-199 gate`);
  }
  if (!ENTRY.trim()) {
    throw new Error("entry is only white space");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r") || ENTRY.includes("\t")) {
    throw new Error("entry is not a single line");
  }
  // Guard the joke's spine: if an edit ever drops the waiting, the
  // essay, or the spite, refuse to ship the line.
  for (const detail of ["47 minutes", "unsaved essay", "out of spite"]) {
    if (!ENTRY.includes(detail)) {
      throw new Error(`entry lost its ${detail} detail`);
    }
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = `${outDir}/entry.txt`;
  writeFileSync(outPath, ENTRY, "utf-8");
  // make.fun collects outputs as another user: leave the file readable.
  chmodSync(outPath, 0o644);
  // Read back and confirm the written bytes are exactly the entry.
  if (readFileSync(outPath, "utf-8") !== ENTRY) {
    throw new Error("read-back mismatch");
  }
}

writeEntry();
