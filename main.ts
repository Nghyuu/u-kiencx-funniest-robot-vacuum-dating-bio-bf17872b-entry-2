import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE = "I collect dust bunnies, I've eaten a sock in every relationship, and I bump into the same chair leg daily, but I always find my way back to you.";

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // Ignore chmod failures (e.g. restricted filesystems); the file is already written.
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
safeChmod(outPath, 0o644);
console.log("Wrote entry.txt");
