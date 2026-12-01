import { writeFileSync, mkdirSync } from "node:fs";

// Locked entry text: exactly 114 ASCII characters, no trailing newline.
const TEXT =
  "By Tuesday I invented a clean fix, by Thursday I treated it as canon, and by Sunday I lectured myself on accuracy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
