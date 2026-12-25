import React from 'react';
import widths from '@/data/imageSizes.json';
import { WIDE } from '@/lib/images';

// Phone requests only the small file. Listing the 1600w original in the same
// srcset made mobile download both.
const LcpImage = ({ src, sizes = '100vw', ...rest }) => {
    const width = widths[src];
    const stem = src && src.endsWith('.webp') ? src.replace(/\.webp$/, '') : '';
    if (!width || !stem || width < 900) return <img src={src} {...rest} />;
    const desktop = [
        width > 1280 + 64 ? `${stem}-1280.webp 1280w` : null,
        `${src} ${width}w`,
        WIDE[src] ? `${stem}-${WIDE[src]}.webp ${WIDE[src]}w` : null,
    ].filter(Boolean).join(', ');
    return (
        <picture>
            <source media="(min-width: 900px)" srcSet={desktop} sizes={sizes} />
            <img src={`${stem}-768.webp`} {...rest} />
        </picture>
    );
};

export default LcpImage;
