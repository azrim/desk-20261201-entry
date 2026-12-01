// Desk entry: check the post pointer and hand a copy to the grader.
//
// The video lives in the X post named by POST.json; this program
// only verifies the pointer, then copies it where the grader looks.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POST.json");
const targetDir = "/output";
const targetPath = join(targetDir, "POST.json");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath}; is POST.json next to main.ts?`);
}

let record: unknown;
try {
  record = JSON.parse(raw);
} catch {
  fail(`${sourcePath} is not valid JSON`);
}

if (typeof record !== "object" || record === null || Array.isArray(record)) {
  fail(`${sourcePath} must hold one JSON object`);
}

const url = (record as { url?: unknown }).url;
if (typeof url !== "string" || url.length === 0) {
  fail(`${sourcePath} must carry a "url" string`);
}

// The address must point at an X post: x.com or twitter.com, with an
// optional www./mobile. prefix, /status/ plus digits, trailing ?/# read past.
const postShape = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/(?:[^/\s]+\/status\/\d+|i\/web\/status\/\d+)([?#]\S*)?$/;
if (!postShape.test(url)) {
  fail(`"url" in ${sourcePath} does not look like an X post address`);
}

console.log(`Copying desk post record to ${targetPath} ...`);

mkdirSync(targetDir, { recursive: true });
const outText = JSON.stringify(record, null, 2) + "\n";
writeFileSync(targetPath, outText, "utf8");
console.log(`Done: wrote ${targetPath} (${outText.length} bytes).`);
