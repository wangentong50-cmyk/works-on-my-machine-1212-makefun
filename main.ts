// It Works on My Machine: One Line Excuse — make.fun entry.
// Angle: a specific confession, not a generic bug joke — the undocumented
// .env, the stale timezone, the ancient cache, and production's first
// meeting with the code at 3 a.m.
// Writes one original line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `It works on my machine because mine has the undocumented .env, a 2023 timezone and a cache older than our CEO — production met the code for the first time at 3 a.m.`;

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);

// Structure check: the excuse, the exact differences, the hour it broke.
for (const bit of ["works on my machine", ".env", "3 a.m."]) {
  if (!LINE.includes(bit)) throw new Error(`excuse lost: ${bit}`);
}
console.log("Voice check passed: excuse, specifics, 3 a.m.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
