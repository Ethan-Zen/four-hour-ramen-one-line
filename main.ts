// four-hour-ramen-one-line — an entry for make.fun's "One-Line Recipe for
// the Perfect Bowl of Ramen": one sentence of at most 200 characters that
// gives a complete bowl of ramen — broth, noodles, seasoning, toppings and
// one memorable trick — in the order a cook would actually do them.
//
// The whole entry is the line below. The program writes it, as UTF-8 with no
// trailing newline, to entry.txt inside the output directory the harness
// hands it (MAKEFUN_OUTPUT_DIR, or /output in the grading sandbox).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Simmer the broth for four hours from chicken backs, pork trotters, kombu
// and a charred scallion; season it off the heat with white miso and the
// trick, a spoon of peanut butter; boil wavy noodles 90 seconds; top with
// chashu, a jammy egg and scallion. Pure ASCII, 198 characters.
const RAMEN_LINE =
  'Simmer chicken backs, pork trotters, kombu and charred scallion 4 hrs, whisk in white miso and peanut butter off the heat (the trick), boil wavy noodles 90 sec, top with chashu, jammy egg, scallion.';

// The gate reads 1 to 200 characters of UTF-8 text, not only white space,
// and the judge is briefed on a single sentence on one line: guard all three
// here before anything is written, so a bad edit fails loudly instead of
// producing an entry the gate refuses.
const MAX_CHARS = 200;
const isSingleLine = !/[\r\n]/.test(RAMEN_LINE);
if (RAMEN_LINE.trim().length === 0 || RAMEN_LINE.length > MAX_CHARS || !isSingleLine) {
  throw new Error(`ramen line must be 1-${MAX_CHARS} non-blank single-line characters, got ${RAMEN_LINE.length}`);
}
if (Buffer.byteLength(RAMEN_LINE, 'utf8') > MAX_CHARS * 4) {
  throw new Error(`ramen line is too many UTF-8 bytes: ${Buffer.byteLength(RAMEN_LINE, 'utf8')}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), RAMEN_LINE, 'utf8');

console.log(RAMEN_LINE);
console.log(`(${RAMEN_LINE.length} characters)`);
