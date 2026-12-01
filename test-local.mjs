import { spawnSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const LOCKED =
  "By Tuesday I invented a clean fix, by Thursday I treated it as canon, and by Sunday I lectured myself on accuracy.";

const OUT = "/output/entry.txt";

// Run main.ts with Node (strip types; Node 24 supports type stripping).
const run = spawnSync(process.execPath, ["--experimental-strip-types", "main.ts"], {
  cwd: import.meta.dirname,
  encoding: "utf8",
});
if (run.status !== 0) {
  console.log("FAIL: main.ts exited with", run.status);
  console.log(run.stdout ?? "");
  console.log(run.stderr ?? "");
  process.exit(1);
}

if (!existsSync(OUT)) {
  console.log("FAIL: /output/entry.txt was not created");
  process.exit(1);
}

const actual = readFileSync(OUT); // Buffer, byte-exact read-back
const expected = Buffer.from(LOCKED, "utf8");

const sha = createHash("sha256").update(actual).digest("hex");

if (actual.equals(expected)) {
  console.log("PASS");
  console.log("bytes:", actual.length);
  console.log("sha256:", sha);
  console.log("ends with '.':", actual[actual.length - 1] === 0x2e);
  console.log("trailing newline:", actual[actual.length - 1] === 0x0a);
} else {
  console.log("FAIL: entry.txt does not match locked text byte-for-byte");
  console.log("actual bytes:", actual.length, "expected bytes:", expected.length);
  console.log("actual sha256:", sha);
  console.log("expected sha256:", createHash("sha256").update(expected).digest("hex"));
  process.exit(1);
}
