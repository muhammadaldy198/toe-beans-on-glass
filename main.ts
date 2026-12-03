// Toe Beans on Glass — one AI-generated kitten picture for the
// Cutest Kitten Picture Showdown. The program ships its picture
// beside this file and writes it to the judge's output path.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "kitten.jpg");
const outputDir = "/output";
const outputPath = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(picture, outputPath);

const header = Buffer.alloc(2);
const { openSync, readSync, closeSync } = await import("node:fs");
const fd = openSync(outputPath, "r");
readSync(fd, header, 0, 2, 0);
closeSync(fd);
if (header[0] !== 0xff || header[1] !== 0xd8) {
  throw new Error("entry picture is not a JPEG");
}
const bytes = statSync(outputPath).size;
if (bytes === 0 || bytes > 1024 * 1024) {
  throw new Error(`entry picture has an invalid size: ${bytes} bytes`);
}
console.log(`wrote ${outputPath} (${bytes} bytes)`);
