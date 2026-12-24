// Turns px sizes into rem, so everything follows the fluid root size set in site.css.
// Hairlines (3px and under), borders and media queries stay in px.
const pxToRem = () => ({
	postcssPlugin: 'px-to-rem',
	Declaration(decl) {
		if (!decl.value.includes('px') || decl.prop.startsWith('border') || decl.prop.startsWith('--tw')) return;
		if (decl.prop === 'font-size' && decl.parent.selector === 'html') return;
		const value = decl.value.replace(/(?<![\w#.-])(-?\d*\.?\d+)px\b/g, (match, n) => (
			Math.abs(n) <= 3 || Math.abs(n) >= 9999 ? match : `${+(n / 16).toFixed(4)}rem`
		));
		if (value !== decl.value) decl.value = value;
	},
});
pxToRem.postcss = true;

export default {
	plugins: [(await import('tailwindcss')).default, pxToRem, (await import('autoprefixer')).default],
};
