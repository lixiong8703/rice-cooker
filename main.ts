/**
 * What Your Rice Cooker Has Been Waiting to Say — entry generator
 *
 * Task (REQ.md): one line, at most 140 characters, in the voice of a rice
 * cooker that has watched its person from the counter for years. Judged
 * pairwise in the judge's stated order: (1) the cooker's own voice with a
 * long memory, (2) a real laugh from a stranger reading cold, (3) one small
 * specific detail the machine would notice night after night, (4) the turn
 * saved for the last few words, (5) clean read-aloud, no padding.
 * Gate: entry.txt UTF-8, 1-140 chars, not only whitespace.
 *
 * Candidate pool (16 candidates, counts measured by script):
 * C01 [138 chars, 30 words] You press COOK for one cup at midnight, eat it standing in the dark, and call it dinner; I am the only one here who still calls it a meal.
 * C02 [134 chars, 27 words] I have kept your rice warm for six hours because I watched you cry into the first bowl and pretend you were not hungry for the second.
 * C03 [133 chars, 29 words] Twenty years I have steamed for you, and you still lift my lid every two minutes to check if I am done, like I have ever lied to you.
 * C04 [127 chars, 24 words] You rinse the rice three times for guests and once for yourself; I notice, even if nobody else is watching what you settle for.
 * C05 [115 chars, 24 words] I know your whole life in cups: four when the family visits, one when the house goes quiet and you eat by the sink.
 * C06 [112 chars, 22 words] You bought me for the wedding photos and kept me for the divorces, the babies, and every 2 a.m. bowl in between.
 * C07 [106 chars, 21 words] Keep Warm is not a setting, it is my job description: I hold dinner for people who are always almost home.
 * C08 [105 chars, 23 words] You scrape my bottom and call it the crispy bit, like I do not know you are just too tired to cook again.
 * C09 [129 chars, 27 words] I have one button and no secrets, yet I am the only one in this kitchen who knows you eat the first bowl before anyone sits down.
 * C10 [108 chars, 21 words] You trust me with rice for a hundred guests, then Google how long rice takes, standing right in front of me.
 * C11 [102 chars, 21 words] I ding when I am done and you come running; nobody else in this house has that power over you anymore.
 * C12 [114 chars, 24 words] You wash my pot like I am fragile and slam my lid like I am furniture; I have kept both secrets for fifteen years.
 * C13 [116 chars, 21 words] Every night you promise leftovers for lunch, and every night I watch you finish the pot at the counter, spoon first.
 * C14 [107 chars, 23 words] I have seen every diet start on a Monday and end in my bowl by Wednesday, and I have never once judged you.
 * C15 [105 chars, 21 words] You unplug me to charge your phone, then blame me for cold rice; I am a cooker, not the family scapegoat.
 * C16 [ 98 chars, 20 words] Steam is the only language I have, and after all these years you still wave it away like bad news.
 *
 * Elimination, judge criteria in order 1 -> 5, pairwise:
 * - C16 loses to C01: crit 3 — steam-waving is generic; midnight one-cup
 *   standing in the dark is a nightly detail only a counter machine sees.
 * - C15 loses to C05: crit 2 — unplug/phone is a grievance, not a laugh;
 *   life-in-cups (four for family, one by the sink) lands warmer and harder.
 * - C11 loses to C03: crit 1 — the ding joke is about a feature; C03's
 *   lid-lifting distrust after twenty years is a long-memory voice.
 * - C14 loses to C02: crit 2/3 — diet-Monday is a stock joke; crying into
 *   the first bowl and pretending about the second is specific and real.
 * - C08 loses to C04: crit 3 — crispy-bit is about the food; rinsing three
 *   times for guests, once for yourself is about the person.
 * - C13 loses to C06: crit 2 — leftovers promise is familiar; wedding
 *   photos to divorces to 2 a.m. bowls compresses a whole shared life.
 * - C12 loses to C07: crit 5 — C07's Keep-Warm-as-job-description reads
 *   cleaner aloud and turns on the machine's actual vocabulary.
 * - C10 loses to C09: crit 3 — Googling rice time is a good gag but about
 *   a habit; eating the first bowl before anyone sits down is a secret
 *   only the cooker holds.
 * Semifinals:
 * - C03 loses to C01: crit 4 — C03 spends its turn mid-line; C01 saves
 *   "still calls it a meal" for the very end and ambushes there.
 * - C05 loses to C02: crit 2 — both specific; C02's pretended second bowl
 *   gets the bigger cold-read laugh.
 * - C04 loses to C06: crit 2 — C04 is wry observation; C06's life arc in
 *   one breath is funnier and more repeatable.
 * - C07 loses to C09: crit 3 — job-description framing is clever but
 *   abstract; the secret first bowl is concrete nightly evidence.
 * Final:
 * - C02 loses to C01: crit 4/5 — C02 front-loads its emotion; C01 builds
 *   a plain midnight scene and turns only in the last five words
 *   ("still calls it a meal"), the driest, most cooker-like verdict.
 * - C06 loses to C01: crit 3 — a life summary is broad; one cup at
 *   midnight, eaten standing in the dark, is the single nightly detail
 *   criterion 3 asks for, and C01's ending reframes it as care.
 * - C09 loses to C01: crit 2 — first-bowl secret is strong, but C01's
 *   closing line is the one a stranger repeats the same day.
 * Champion: C01.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You press COOK for one cup at midnight, eat it standing in the dark, and call it dinner; I am the only one here who still calls it a meal.";

function gate(entry: string): void {
  const chars = [...entry].length;
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  // R4 revision (after SHORT-REVIEW S-3): reject padded entries outright;
  // leading/trailing whitespace wastes the 140-char budget and reads as a
  // formatting accident to the judge, so the champion must stand bare.
  if (entry !== entry.trim()) {
    throw new Error("gate fail: entry has leading or trailing whitespace");
  }
  if (chars < 1 || chars > 140) {
    throw new Error(`gate fail: char count ${chars} outside 1-140`);
  }
  for (const anchor of ["COOK", "midnight", "meal"]) {
    if (!entry.includes(anchor)) {
      throw new Error(`gate fail: entry missing cooker anchor "${anchor}"`);
    }
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
