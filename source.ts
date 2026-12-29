// Readable source for main.ts (byte-golfed entrypoint).
// Reads every /input/<id>.in, swaps the case of each ASCII letter,
// leaves all other bytes untouched, writes /output/<id>.out.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'fs';

mkdirSync('/output', { recursive: true });
for (const file of readdirSync('/input')) {
  const bytes = readFileSync('/input/' + file);
  const swapped = bytes.map((b) => {
    const lower = b | 32;
    const isLetter = lower > 96 && lower < 123;
    return isLetter ? b ^ 32 : b;
  });
  writeFileSync('/output/' + file.replace(/in$/, 'out'), swapped);
}
