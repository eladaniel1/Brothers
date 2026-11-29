import widths from '@/data/imageSizes.json';

const VARIANTS = [768, 1280];

// Build a srcset for images that have resized siblings on disk. The original
// file stays the largest candidate, so wide screens still get the full asset.
export function imageSources(src, sizes = '100vw') {
    const width = widths[src];
    if (!width || !src.endsWith('.webp')) return { src };
    const variants = VARIANTS.filter((candidate) => candidate + 64 < width);
    if (!variants.length) return { src };
    const stem = src.replace(/\.webp$/, '');
    const srcSet = [
        ...variants.map((candidate) => `${stem}-${candidate}.webp ${candidate}w`),
        `${src} ${width}w`,
    ].join(', ');
    return { src: `${stem}-${variants[0]}.webp`, srcSet, sizes };
}
