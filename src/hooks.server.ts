// Runs only while the pages are prerendered: sets <html lang> (src/app.html) from the page's path.
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = ({ event, resolve }) => {
	const { pathname } = event.url;
	const lang = pathname === '/zh' || pathname.startsWith('/zh/') ? 'zh-CN' : 'en';
	return resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', lang) });
};
