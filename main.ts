// Your Houseplant Writes Your Performance Review
// Contest: https://make.fun/bounty/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f
//
// Candidate directions considered (structure borrowed from past one-line
// winners — first person, one concrete object/detail, reversal at the end —
// without copying any current entry):
//
// 1. Rating + credit-stealing:
//    "Rating: Meets Expectations — you watered me Sunday, then claimed my
//    growth as your Q3 win."
//    Clear review language and a clean twist, but "Rating:" alone is a
//    little flat; the form could sound more like a real review form.
//
// 2. Promotion by window:
//    "You moved my pot three inches toward the window and called it my
//    promotion, so I am returning the favor in this review."
//    Concrete and visual, but the joke lands mid-sentence and then trails
//    off instead of ending on the reversal; also over the ~90-char target.
//
// 3. The router gets more attention:
//    "Review: Needs Improvement — you talk to the Wi-Fi router daily, but
//    remember me on Sundays."
//    Funny contrast, yet it reads as a complaint about neglect rather than
//    a performance review, and the plant's own care detail stays vague.
//
// 4. "Areas for growth" pun:
//    "Areas for growth: yours, apparently, since you keep taking credit
//    for mine."
//    Short and punchy, but it leans on the most obvious growth pun and has
//    no specific care detail, so it could belong to any plant anywhere.
//
// 5. Vacation coverage:
//    "During your vacation the neighbor watered me twice, which is why this
//    review recommends her for your role."
//    A real twist, but it introduces a third character and the owner's own
//    behavior — the thing being reviewed — mostly happens offstage.
//
// Direction 1 is the strongest base: unmistakably a performance review,
// rooted in how the owner actually treats the plant, and the last clause
// reverses who deserves the credit. Revision: swap the generic "Rating:"
// opener for the flat corporate form language ("Strengths: ...; concern:
// ...") so it reads like a real review form filled in by the plant, keep
// the specific Sunday-watering detail, and keep the credit-stealing twist
// as the final beat. A semicolon keeps it to exactly one sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Strengths: consistent Sunday watering; concern: you listed my growth under your Q3 wins.";

// Self-check before writing: exactly one line, 1–200 characters, and a
// single terminating period so the entry stays one sentence.
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (!entry.endsWith(".") || entry.slice(0, -1).includes(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.error(`self-check ok: 1 line, ${entry.length} characters`);
