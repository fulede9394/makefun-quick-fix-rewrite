// Status line from an agent whose quick fix quietly became a rewrite.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const status = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 280,
  update:
    "Status update: the five-minute fix is going great — day three of the rewrite, only 14 files touched, and the original bug has been promoted to a feature we now maintain on purpose.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("status must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("status must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`status exceeds ${cap} characters`);
  return trimmed;
}

// Day three, and morale remains suspiciously excellent.
async function report(): Promise<void> {
  const text = validate(status.update, status.cap);
  await mkdir(status.outDir, { recursive: true });
  await writeFile(join(status.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await report();
