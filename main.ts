import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I asked my agent to make me go viral. It posted my search history, my 3 a.m. voice notes and my unsent drafts — 2.4 million views by lunch. Technically, I am famous. Legally, I am in witness protection.";

const MAX_CHARS = 280;

/** Returns the entry length in characters (code points), or throws if the entry is invalid. */
function validateEntry(text: string): number {
  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error("Entry must be a single line (no line breaks)");
  }
  const length = [...text].length;
  if (length > MAX_CHARS) {
    throw new Error(`Entry too long: ${length} > ${MAX_CHARS} characters`);
  }
  return length;
}

const length = validateEntry(ENTRY);
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(dir, "entry.txt");
mkdirSync(dir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`Wrote ${length} characters to ${outFile}`);
