// One-off rasterizer for the official Brothers logo SVGs.
// Run from apps/web: npx --yes sharp is not used as a library here;
// this script expects `sharp` and `png-to-ico` to be importable
// (npx is wired in the npm script "logos").
import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const sharp = require('sharp');
const pngToIco = require('png-to-ico').default;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const svgPath = path.join(root, 'public/images/logo/brothers-logo-full-color.svg');
const outDir = path.join(root, 'public/images/logo');
const publicDir = path.join(root, 'public');

const ASPECT = 545 / 352;

async function rasterWide(width) {
    const height = Math.round(width / ASPECT);
    const png = await sharp(svgPath, { density: 300 })
        .resize(width, height, { fit: 'fill' })
        .png()
        .toBuffer();
    const webp = await sharp(png).webp({ quality: 90 }).toBuffer();
    await fs.writeFile(path.join(outDir, `brothers-logo-full-color-${width}.png`), png);
    await fs.writeFile(path.join(outDir, `brothers-logo-full-color-${width}.webp`), webp);
    return { width, height, pngBytes: png.length };
}

async function squareIcon(size, filename) {
    const pad = Math.round(size * 0.14);
    const inner = size - pad * 2;
    const logoW = inner;
    const logoH = Math.round(inner / ASPECT);
    const logo = await sharp(svgPath, { density: 384 })
        .resize(logoW, logoH, { fit: 'fill' })
        .png()
        .toBuffer();
    const png = await sharp({
        create: { width: size, height: size, channels: 4, background: '#ffffff' },
    })
        .composite([{ input: logo, left: Math.round((size - logoW) / 2), top: Math.round((size - logoH) / 2) }])
        .png()
        .toBuffer();
    await fs.writeFile(path.join(publicDir, filename), png);
}

const wide = [];
for (const width of [512, 1000, 1080]) wide.push(await rasterWide(width));

await fs.mkdir(publicDir, { recursive: true });
await squareIcon(16, 'favicon-16.png');
await squareIcon(32, 'favicon-32.png');
await squareIcon(48, 'favicon-48.png');
await squareIcon(180, 'apple-touch-icon.png');
await squareIcon(192, 'icon-192.png');
await squareIcon(512, 'icon-512.png');

const ico = await pngToIco([
    path.join(publicDir, 'favicon-16.png'),
    path.join(publicDir, 'favicon-32.png'),
    path.join(publicDir, 'favicon-48.png'),
]);
await fs.writeFile(path.join(publicDir, 'favicon.ico'), ico);

console.log(JSON.stringify({ wide, icoBytes: ico.length }, null, 2));
