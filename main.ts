// Funniest CAPTCHA One-Liner — make.fun entry
// The machine speaks: polite, suspicious, faintly smug. The twist is that
// quietly obeying is exactly what a robot would do; a human argues.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Please select every bicycle. Incorrect. A real human would have argued with us by now — try again, suspect.";

if (line.length > 200) throw new Error(`line too long: ${line.length}/200`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
