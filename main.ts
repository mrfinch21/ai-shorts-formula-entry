import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280;
const entry =
  "HOOK0-2:06:00 alarm+wallet↑;'AI farmed as I slept—1tx failed'(loop:gain?) CAP wordwise Montserrat800/64 low-ctr;yellow #/verb=anchor BEAT0hook2proof7 02claim12 03:30swap17 05stake22fail-rehook27bal+tomorrow?→alarm TOOL Runway9:16,11Labs1.05x,CapCut,Prem-14LUFS Repeat:lock3,swap#";

if ([...entry].length < 1 || [...entry].length > MAX_CHARS) {
  throw new Error("entry outside 1-280 character gate");
}
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf8");
if (readFileSync(OUTPUT_PATH, "utf8") !== entry) {
  throw new Error("read-back mismatch");
}
