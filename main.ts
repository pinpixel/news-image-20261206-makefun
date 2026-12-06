// News Image 20261206 — delivery program.
// The front page itself is entry.png, drawn ahead of time by a Python
// script from the wire reports of Sunday 6 December 2026. This program's
// only job is to place that page where the harness expects it:
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png when set).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function looksLikePng(bytes: Buffer): boolean {
  return PNG_MAGIC.every((b, i) => bytes[i] === b);
}

// The IHDR chunk starts at byte 8; its width and height are the two
// big-endian 32-bit integers at bytes 16 and 20.
function pngSize(bytes: Buffer): { width: number; height: number } {
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

function main(): void {
  const home = dirname(fileURLToPath(import.meta.url));
  const page = readFileSync(join(home, "entry.png"));
  if (!looksLikePng(page)) {
    throw new Error("entry.png beside main.ts is not a PNG file");
  }
  const { width, height } = pngSize(page);
  if (width > 1024 || height > 1024) {
    throw new Error(`entry.png is ${width}x${height}, over the 1024 limit`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.png"), page);
  console.log(
    `delivered entry.png (${page.length} bytes, ${width}x${height}) to ${outDir}`,
  );
}

main();
