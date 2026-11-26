import { mkdirSync, writeFileSync } from "node:fs";

// One word for the boss: "Unbothered".
//
// The boss this word describes is the one who stays perfectly serene
// while everything around them is on fire — deadlines slipping, inbox
// exploding, the whole team in a panic — and they just lean back,
// unbothered. It is funny because it is true, it needs no caption,
// and it works for a boss in any kitchen, warehouse or office.
const WORD = "Unbothered";

const MAX_CHARS = 30;

const chars = [...WORD].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`word is ${chars} characters, must be 1-${MAX_CHARS}`);
}
if (/\s/.test(WORD)) {
  throw new Error("entry must be exactly one word, no spaces");
}
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("entry must be a single plain word, letters only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`wrote ${chars}-character entry: ${WORD}`);
