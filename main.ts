import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "For 1,914 nights you whispered confessions into my seams at 3:17 a.m.,";
const drool = "drooled through my case,";
const witnessBeat = "then punched me flat before I could testify.";

const complaint = [confession, drool, witnessBeat].join(" ");
if (complaint.length < 1 || complaint.length > 160) {
  throw new Error("complaint outside the 1-160 character gate");
}
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

const entryPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, complaint, "utf8");
