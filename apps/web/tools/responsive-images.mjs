// Writes smaller WebP siblings next to each wide photo and records intrinsic
// widths in src/data/imageSizes.json. Desktop still uses the original file.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const imageDir = path.join(root, 'public/images');
const manifestPath = path.join(root, 'src/data/imageSizes.json');
const widths = [768, 1280];

const files = [];
const walk = async (dir) => {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) await walk(full);
        else if (entry.name.endsWith('.webp') && !/-\d+\.webp$/.test(entry.name)) files.push(full);
    }
};
await walk(imageDir);

const manifest = {};
let written = 0;
for (const file of files.sort()) {
    const rel = `/${path.relative(path.join(root, 'public'), file).split(path.sep).join('/')}`;
    if (rel.includes('/logo/') || rel.includes('graffiti')) continue;
    const meta = await sharp(file).metadata();
    if (!meta.width || meta.width < 900) continue;
    manifest[rel] = meta.width;
    const stem = file.replace(/\.webp$/, '');
    for (const width of widths) {
        if (width + 64 >= meta.width) continue;
        const target = `${stem}-${width}.webp`;
        const buffer = await sharp(file)
            .resize({ width, withoutEnlargement: true })
            .webp({ quality: 78, effort: 4 })
            .toBuffer();
        const previous = await readFile(target).catch(() => null);
        if (!previous || !previous.equals(buffer)) {
            await writeFile(target, buffer);
            written += 1;
        }
    }
}

const json = `${JSON.stringify(manifest, null, 2)}\n`;
const previousJson = await readFile(manifestPath, 'utf8').catch(() => '');
if (previousJson !== json) await writeFile(manifestPath, json);
console.log(`Responsive images: ${Object.keys(manifest).length} sources, ${written} files written`);
