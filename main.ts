// session-expired-line — main.ts
//
// A tiny Node program for the make.fun bounty
// "Your Session Has Expired: The One-Line Version That Hurts".
//
// Its whole job is to hand the judge one single line: the familiar
// "your session has expired, please log in again" notice, rewritten
// so the sting lands on the last few words. Nothing is fetched, no
// arguments are read, no randomness is involved — the same line is
// written on every run, byte for byte.
//
// The line is assembled from parts on purpose: the polite official
// opening, then the confession about what the session did with the
// user's unsaved work while it was still alive. Keeping the pieces
// separate in the source makes it obvious where the setup ends and
// the punchline begins.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The polite part: the notice every login screen already says.
const opening = "Your session has expired. Please log in again";

// The painful part: what the session was doing with your work
// in the minutes before it gave up on you.
const sting =
  "it held your unsaved essay for 47 minutes, then got bored and deleted it out of spite.";

// One line, exactly. The em dash joins the two halves so the
// sentence reads as a single breath, and the joke lands at the end
// instead of giving itself away up front. Total length stays well
// under the 199-character cap, so the gate has nothing to object to.
const entry = `${opening} — ${sting}`;

// The harness tells us where to put the result through
// MAKEFUN_OUTPUT_DIR; /output is the documented fallback.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
