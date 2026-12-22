// Runs only while the pages are prerendered: sets <html lang> (src/app.html) from the page's path.
import type { Handle } from '@sveltejs/kit';

const LANGS: Record<string, string> = { 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' };

export const handle: Handle = ({ event, resolve }) => {
	const lang = LANGS[event.url.pathname.split('/')[1] ?? ''] ?? 'en';
	return resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', lang) });
};
