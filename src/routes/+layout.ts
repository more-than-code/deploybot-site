// No client JavaScript of ours (GoatCounter's page-view script in app.html is the one exception,
// docs/site.md): every page is rendered once at build time (spec-site-pages §3.1).
export const prerender = true;
export const csr = false;
export const trailingSlash = 'never';

/**
 * home: the overview pages have Get started in their hero, so the header leaves out Sign in there
 * (Joe 2026-12-05). lang: the header, footer and language links to show. guide: the page is an install
 * guide, so a language link goes to the other language's guide, not its overview. path: this page, for the
 * current language's own link; the 404 is served at any URL, so it has none.
 */
export const load = ({ url }: { url: URL }) => {
	const [, first, second] = url.pathname.split('/');
	const lang = first === 'zh-cn' || first === 'zh-tw' ? first : 'en';
	return { home: url.pathname === '/' || (lang !== 'en' && !second), lang, guide: lang !== 'en' && second === 'install', path: url.pathname === '/404' ? undefined : url.pathname } as const;
};
