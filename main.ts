// news-image-20261127 — "THE WORLD IN ONE DAY", Friday 27 November 2026.
// The entry is a program that writes one image to /output/entry.png: a
// newspaper front page summing up the day's world news. Lead: the drone
// strike on Kuwait that killed two Italians. The image is entry.png beside
// this file (JPEG bytes under the .png name, told apart by its first bytes);
// the program copies its exact bytes to the output directory, so both
// runs write the same bytes. Node 22, standard library only.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const image = readFileSync(new URL('./entry.png', import.meta.url));

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), image);

// Fail loudly if the copy came out short, instead of handing the judge a
// truncated image.
const written = readFileSync(join(outDir, 'entry.png'));
if (written.length !== image.length) {
  throw new Error(`entry.png write mismatch: ${written.length} of ${image.length} bytes`);
}
