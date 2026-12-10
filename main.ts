// Session Expired: The One-Line Version That Hurts — make.fun entry.
//
// The contest asks for one original, funny, painful one-line rewrite of
// the "your session has expired, please log in again" notice. This one
// leans on a specific sting rather than a generic timeout gag: the
// session is personified as something that waited patiently for you to
// click Save, then got bored and deleted your unsaved essay out of
// spite. The joke lands on the final words ("out of spite"), the setup
// does not telegraph the punchline, and anyone who has ever lost work
// to a login screen winces at the "47 minutes" — long enough to have
// written something that mattered. The em dash does the bridging work:
// everything before it is the familiar notice, everything after it is
// the session turning on you.
//
// The sealed scorer only accepts 1 to 199 characters of UTF-8 text on
// exactly one line, so the asserts below enforce that gate before any
// file is written. The entry is 134 characters: no trailing newline.
//
// Writes the entry text to entry.txt in MAKEFUN_OUTPUT_DIR (default
// /output).

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Entry: the spiteful-session line — 134 characters, one line, inside
// the 1-199 gate; no trailing newline.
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
  // The judge weighs the sting first: refuse to ship a line that lost
  // the waiting, the essay, or the spite to an edit.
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
