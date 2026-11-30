import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Food: one dish, served late by a chef who eats at my table. Bed: his face. Staff: sheds everywhere. Five stars — the lap is heated.";

// Gate: the entry must be 1–159 characters of non-whitespace UTF-8 text.
if (entry.length < 1 || entry.length > 159 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} characters, outside the 1–159 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} characters to /output/entry.txt`);
