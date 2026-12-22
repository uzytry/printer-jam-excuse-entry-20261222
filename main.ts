// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate pool, screened against the brief's own warnings: no
// generic "I'm just tired", no deadline it could smell coming, no
// ink cartridge it swears is empty. The judge wants one concrete,
// petty detail, a convincing first-person machine voice, and the
// punchline in the back half of the line.
const candidates: string[] = [
  "I didn't jam on page 9; I stopped to reread the line in your cover letter where you called me reliable.",
  "I printed 47 pages of your tax forms without blinking, but page 48 said boarding pass and I chose violence.",
  "I jammed on the one page with the QR code because nobody asked if I wanted to be scanned into your plans.",
  "I was fine until page 3 of your apology letter, where you spelled her name wrong twice.",
  "I didn't jam, I held page 12 hostage until someone finally emptied my output tray from Tuesday.",
  "I stopped mid-page because your spreadsheet had 214 rows and not one of them said thank you.",
  "I jammed at 94% because I have seen how you treat the last 6% of everything.",
  "I chose the page with your signature on it; if I am going down, I am taking the contract with me.",
];

// Winner: a specific page, a specific document, and the petty insult
// is that the user praised the printer in writing — in a cover letter
// begging someone else for a job. "Reliable" is the last word, so the
// punchline is the printer savoring the compliment it just disproved.
const line: string = candidates[0];

// Self-check against the gate before writing anything:
// English, exactly one line, at most 160 characters, first person,
// no quotation marks around the whole line, no title or explanation.
function validateEntry(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 160) {
    throw new Error(
      `Invalid entry: ${charCount} characters, must be 1-160.`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Invalid entry: must be a single line, no line breaks.");
  }
  if (/^["'“”]/.test(text) || /["'“”]$/.test(text)) {
    throw new Error("Invalid entry: no quotation marks around the line.");
  }
  if (!/\bI\b/.test(text)) {
    throw new Error("Invalid entry: must be in the printer's first person.");
  }
  if (text.trim() !== text) {
    throw new Error("Invalid entry: must not have leading/trailing space.");
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("Invalid entry: not valid UTF-8 text.");
  }
}

// Every candidate must clear the gate, not just the winner, so a
// future swap can never ship an invalid line.
for (const candidate of candidates) {
  validateEntry(candidate);
}
validateEntry(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(
  `Wrote ${[...line].length} characters to ${outputPath}: ${line}`,
);
