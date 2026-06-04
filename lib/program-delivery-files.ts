import fs from "fs";
import path from "path";

/**
 * Put deliverable files in `private/program-files/` at the repo root.
 * Default filename: `{slug}.pdf` (e.g. `wang-squat.pdf`).
 */


const CUSTOM_FILENAME: Partial<Record<string, string>> = {
  "wang-squat": "Wang Squat Program.pdf",
  "recomp": "Wang Squat Program.pdf",
  "wang-deadlift":"Wang Deadlit Program.pdf",
};

export function getProgramDeliveryFilePath(slug: string): string {
  const filename = CUSTOM_FILENAME[slug] ?? `${slug}.pdf`;
  return path.join(process.cwd(), "private", "program-files", filename);
}

export function programDeliveryFileExists(slug: string): boolean {
  try {
    return fs.existsSync(getProgramDeliveryFilePath(slug));
  } catch {
    return false;
  }
}
