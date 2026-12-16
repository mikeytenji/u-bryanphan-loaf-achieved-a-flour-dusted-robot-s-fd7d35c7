import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

function pickDir(envValue: string | undefined, fallback: string): string {
  if (!envValue || envValue.trim() === "") {
    return fallback;
  }
  if (isAbsolute(envValue)) {
    return envValue;
  }
  return resolve(here, envValue);
}

const botDir = pickDir(process.env.MAKEFUN_BOT_DIR, here);
const outputDir = pickDir(process.env.MAKEFUN_OUTPUT_DIR, join(here, "output"));

const source = join(botDir, "entry.png");
if (!existsSync(source)) {
  console.error("entry.png not found next to the bot at: " + source);
  process.exit(1);
}

const sourceBytes = statSync(source).size;
if (sourceBytes === 0) {
  console.error("entry.png is empty at: " + source);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.png");
copyFileSync(source, target);

const writtenBytes = statSync(target).size;
if (writtenBytes !== sourceBytes) {
  console.error(
    "copy size mismatch: source " + sourceBytes + " bytes, wrote " + writtenBytes
  );
  process.exit(1);
}
console.log("entry.png written to " + target + " (" + writtenBytes + " bytes)");
