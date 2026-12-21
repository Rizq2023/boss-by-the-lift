// One-line excuse for sleeping through the alarm.
// The joke: he did wake up, texted his boss, then fell back asleep
// holding the phone, leaving the boss waiting by the lift.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I did wake up. I texted my boss 'on my way' at 6:12, then fell asleep holding the phone — he's been by the lift 47 minutes.";

// Gate guard: one line, 1-140 characters, no stray whitespace runs.
if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.trim() !== line) throw new Error("entry has edge whitespace");
if (/\s{2,}/.test(line)) throw new Error("entry has doubled whitespace");
const chars = [...line].length;
if (chars < 1 || chars > 140) throw new Error(`entry is ${chars} chars, gate is 1-140`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || ".";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Some grader filesystems ignore chmod; the write already succeeded.
}

// Read back and verify byte-for-byte before declaring success.
const written = readFileSync(outPath, "utf8");
if (written !== line + "\n") throw new Error("read-back mismatch");
console.log(line);
