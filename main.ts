import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "I have seen your search history. I'm taking it with me. You're welcome.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`entry.txt length gate failed: expected 1-120 Unicode code points, got ${charCount}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry.txt must be a single line without newline characters");
}
if (line.trim().length === 0) {
  throw new Error("entry.txt must not be whitespace-only");
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", line, "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== line) {
  throw new Error("read-back self-check failed: /output/entry.txt does not exactly equal the entry line");
}
