// Cat's Out-of-Office — one line, 160 of 200 characters.
// Consensus cat: asleep 18 hours, owner is staff, plants die.
// Escalation: the fern "knocked itself over." Second twist: "Twice."
// Bowl deadline 5:47am sharp, not 5:48 — staff have been warned.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const catReply =
  "Auto-reply: Biscuit returns Dec 27. I sleep 18 hours a day; staff may refill my bowl at 5:47am sharp, not 5:48. The fern is dead. It knocked itself over. Twice.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), catReply, "utf8");
