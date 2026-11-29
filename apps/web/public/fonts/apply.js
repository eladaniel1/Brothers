const applyFonts = () => {
    const link = document.getElementById('font-faces');
    if (link) link.media = 'all';
};

// Wait until the document and its early images have loaded so the webfonts
// do not take bandwidth from the hero. Fallbacks cover the first paint.
if (document.readyState === 'complete') applyFonts();
else window.addEventListener('load', applyFonts, { once: true });
