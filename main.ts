import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Code-point pairs per line: swap each adjacent pair, an odd trailing
// character stays in place.
const inputDir = "/input";
const outputDir = "/output";
const fileName = readdirSync(inputDir).find((file) => file.endsWith(".in"))!;
const testId = fileName.slice(0, -3);
const text = readFileSync(`${inputDir}/${fileName}`, "utf8");
const lines = text.split("\n");
lines.pop();

const swappedLines = lines.map((line) => {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const first = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = first;
  }
  return characters.join("");
});

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/${testId}.out`, swappedLines.join("\n") + "\n");
