import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 199;
const entry = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "entry.txt"));
const text = entry.toString("utf8");
if (text.length === 0) {
  throw new Error(`entry is empty (limit: ${LIMIT} chars)`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error(`entry must be a single line with no newline (limit: ${LIMIT} chars)`);
}
if ([...text].length > LIMIT) {
  throw new Error(`entry is ${[...text].length} chars, exceeding the ${LIMIT}-char limit`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
