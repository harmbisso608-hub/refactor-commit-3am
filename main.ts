import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The 3 A.M. Refactor Commit Message, in One Line. The comedy lives in
// the gap between "no behavior changed" and the behaviors now in hiding,
// so the message keeps a straight face. It lands in /output/entry.txt.
const message =
  "refactor(core): renamed everything at 3 a.m. so future me can enjoy archaeology; no behavior changed, several behaviors are now hiding.";

const MAX_CHARS = 160;
const MAX_WORDS = 25;

const chars = [...message].length;
const words = message.split(/\s+/).filter(Boolean).length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`commit message is ${chars} characters, gate allows 1-${MAX_CHARS}`);
}
if (words > MAX_WORDS) {
  throw new Error(`commit message is ${words} words, brief asks about ${MAX_WORDS}`);
}
if (message.includes("\n")) {
  throw new Error("a one-line commit message cannot contain a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message, "utf8");

if (readFileSync("/output/entry.txt", "utf8") !== message) {
  throw new Error("written entry does not match the commit message");
}

console.log(`${message} (${chars}/${MAX_CHARS} characters, ${words}/${MAX_WORDS} words)`);
