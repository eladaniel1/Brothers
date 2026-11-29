import { readFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const PLUGIN_DIR = path.dirname(fileURLToPath(import.meta.url));
const RUNTIME_PATH = path.resolve(PLUGIN_DIR, 'ecommerce-tracking-runtime.js');
const META_PIXEL_ID_PATTERN = /^\d{1,30}$/;

const readTrackingId = (value, pattern) => (value && pattern.test(value) ? value : null);

const readTrackingConfig = () => ({
	metaPixelId: readTrackingId(process.env.ECOMMERCE_META_PIXEL_ID, META_PIXEL_ID_PATTERN),
});

const toConfigAssignment = (config) => `window.__HORIZONS_ECOMMERCE_TRACKING__ = ${JSON.stringify(config)};`;

export const getEcommerceTrackingScript = () => {
	const config = readTrackingConfig();

	if (!config.metaPixelId) {
		return null;
	}

	return `${toConfigAssignment({ metaPixelId: config.metaPixelId })}\n${readFileSync(RUNTIME_PATH, 'utf-8')}`;
};

// GA4 is configured inside the site-wide GTM container (GTM-T5KL5RZ9).
// Do not emit a second gtag.js / gtag('config') snippet.
export const getGoogleTag = () => null;

export default function ecommerceTrackingPlugin() {
	return {
		name: 'horizons-ecommerce-tracking',
		apply: 'build',
		transformIndexHtml() {
			const googleTag = getGoogleTag();
			const script = getEcommerceTrackingScript();

			return [
				...(googleTag ? [
					{ tag: 'script', children: googleTag.inlineScript, injectTo: 'head' },
					{ tag: 'script', attrs: { async: true, src: googleTag.src }, injectTo: 'head' },
				] : []),
				...(script ? [{ tag: 'script', children: script, injectTo: 'head' }] : []),
			];
		},
	};
}
