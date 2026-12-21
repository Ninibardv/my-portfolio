// Converts every JPG/PNG in images-src/ into AVIF + WebP under public/images/,
// keeping the folder structure and capping width at 2000px.
//
//   images-src/projects/design-01/cover.jpg
//   → public/images/projects/design-01/cover.avif
//   → public/images/projects/design-01/cover.webp
//
// In content, refer to it without an extension: '/images/projects/design-01/cover'.
// Run: npm run images
import { mkdir, readdir, stat } from 'node:fs/promises';
import { dirname, extname, join, relative } from 'node:path';
import sharp from 'sharp';

const SRC = 'images-src';
const OUT = 'public/images';
const MAX_WIDTH = 2000;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (/\.(jpe?g|png)$/i.test(entry.name)) yield p;
  }
}

let count = 0;
for await (const file of walk(SRC)) {
  const base = join(OUT, relative(SRC, file)).slice(0, -extname(file).length);
  await mkdir(dirname(base), { recursive: true });
  const img = sharp(file).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true });
  await img.clone().avif({ quality: 55 }).toFile(`${base}.avif`);
  await img.clone().webp({ quality: 78 }).toFile(`${base}.webp`);
  const kb = async (f) => Math.round((await stat(f)).size / 1024);
  console.log(`${relative(SRC, file)} → avif ${await kb(`${base}.avif`)}KB · webp ${await kb(`${base}.webp`)}KB`);
  count++;
}
console.log(count ? `Done: ${count} image(s).` : `No JPG/PNG found in ${SRC}/.`);
