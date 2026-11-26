import * as fs from "node:fs";
import * as path from "node:path";

// The Painfully Honest Out-of-Office: one brutally honest but still
// polite out-of-office auto-reply, at most 200 characters.
const reply =
  "I am out of office until Monday, and honestly my first hour back will be deleting emails I was never going to answer, so please resend anything that actually matters.";

// Self-check against the competition gate before writing: the entry must
// be one non-empty line of 1-200 characters. Fail loudly instead of
// writing an invalid entry.
const codePoints = [...reply].length;
if (reply.trim().length === 0) {
  throw new Error("reply must not be empty or whitespace-only");
}
if (reply.includes("\n") || reply.includes("\r")) {
  throw new Error("reply must be a single line");
}
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`reply must be 1-200 characters, got ${codePoints}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), reply, "utf8");
