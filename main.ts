import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Satu baris jawaban: apakah semua air sama?
const line =
  "Tidak — semua air sama-sama H2O, yang beda cuma harga dan ceritanya: air hujan gratis, air mineral Rp5.000, air matamu tak ternilai.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
