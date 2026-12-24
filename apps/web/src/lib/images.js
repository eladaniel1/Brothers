import widths from '@/data/imageSizes.json';

const VARIANTS = [768, 1280];

// Photos that run edge to edge also have a larger file, so they stay sharp on
// ultrawide and high-density screens.
export const WIDE = {
    '/images/hero-great-room.webp': 3200,
    '/images/project-kitchen-island.webp': 2400,
    '/images/bathroom.webp': 2400,
    '/images/service-additions.webp': 2400,
};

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
        ...(WIDE[src] ? [`${stem}-${WIDE[src]}.webp ${WIDE[src]}w`] : []),
    ].join(', ');
    return { src: `${stem}-${variants[0]}.webp`, srcSet, sizes };
}
