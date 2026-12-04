// Entry for make.fun "Planet Earth v2.0 Patch Notes": writes one patch note line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const NOTE =
  "v2.0: Socks are no longer guaranteed to ship in pairs. The dryer will keep one of each for telemetry.";

// The gate takes 1 to 180 characters of UTF-8 text, not only white space.
if (NOTE.trim().length === 0 || [...NOTE].length > 180) {
  throw new Error("patch note breaks the gate: " + [...NOTE].length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NOTE, "utf8");
