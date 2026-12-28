// No Svelte in the browser: every page is rendered once at build time (spec-site-pages §3.1). The three scripts are
// GoatCounter's page views, added after the build, the docs side bar's and the chat's (docs/site.md, "How it is built").
export const prerender = true;
export const csr = false;
export const trailingSlash = 'never';

/**
 * lang: the header, footer and language links to show. kind: the page is an install
 * guide or the security page, so a language link goes to that page in the other language, not its overview. path: this page, for the
 * current language's own link; the 404 is served at any URL, so it has none.
 */
export const load = ({ url, data }: { url: URL; data: { updated: string } }) => {
	const [, first, second] = url.pathname.split('/');
	const lang = first === 'zh-cn' || first === 'zh-tw' ? first : 'en';
	const kind = second === 'security' ? 'security' : lang !== 'en' && second === 'install' ? 'install' : undefined;
	return { ...data, lang, kind, path: url.pathname === '/404' ? undefined : url.pathname } as const;
};
