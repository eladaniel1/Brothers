import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import { loadPages } from '@/pageLoaders';
import '@/index.css';

// The prerendered HTML is already on screen. Wait until that document has
// loaded before pulling the page chunk, so the chunk does not compete with
// the hero image. GTM is started by its own snippet and is not delayed here.
const pageReady = new Promise((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', () => resolve(), { once: true });
});
await pageReady;
const pages = await loadPages(window.location.pathname);

ReactDOM.createRoot(document.getElementById('root')).render(
	<App pages={pages} />
);
