// Missed the 9 AM Call? Best One-Line Excuse Wins
// Coordinator revision: re-read against the judge brief after a local run;
// balcony image dodges alarm/traffic clichés already, so the entry
// text is kept byte-identical after the revision run.
//
// Craft notes — candidates drafted, all dodging alarm-clock / traffic /
// oversleeping lines, each with a specific lived-that-morning detail:
//   1. Toddler hid the phone in the laundry basket, then led me to the
//      wrong basket twice. (Cute, but toddler-hides-phone is well worn.)
//   2. Joined last week's link, alone, nodding at "waiting for host".
//      (Believable, but wrong-link excuses will crowd the field.)
//   3. Cat sat on the laptop at 8:58 and opened 47 tabs, none the meeting.
//   4. Plumber booked for 7 arrived at 8:57, holding the only bathroom
//      hostage and asking questions.
//   5. Put the phone on Do Not Disturb for the call, then carefully did
//      not disturb myself either. (Pun first, lived detail second.)
//   6. Rehearsed the update in the shower so well I forgot the part
//      where I actually joined.
//   7. Neighbour knocked at 8:57 to return a parcel, then stayed to
//      explain why he had opened it.
//   8. Kid's school called at 8:56: he had traded his shoes for a
//      sticker and needed new ones.
//   9. Sat down ready at 8:58 and the chair chose that moment to retire.
//
// Winner (below): the balcony lockout. One image does all the work —
// 8:57 timestamps it three minutes before the call, pajamas and coffee
// make it a morning someone actually lived, and the phone ringing
// inside explains the miss without a word of backstory. It stings
// (self-inflicted, so close) and forgives (helpless, in pajamas,
// watching it ring). No alarm, no traffic, no oversleeping, and the
// joke lands unexplained inside a single tight line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry — I locked myself on the balcony at 8:57 in my pajamas, coffee in hand, watching my phone ring inside.";

// Gate: UTF-8 text of 1 to 120 characters, not only white space, one line.
if (entry.trim().length === 0 || [...entry].length > 120 || entry.includes("\n")) {
  throw new Error(`entry violates gate: ${[...entry].length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
