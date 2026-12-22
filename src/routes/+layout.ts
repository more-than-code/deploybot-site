// No client JavaScript of ours (GoatCounter's page-view script in app.html is the one exception,
// docs/site.md): every page is rendered once at build time (spec-site-pages §3.1).
export const prerender = true;
export const csr = false;
export const trailingSlash = 'never';

/**
 * home: the two overview pages have Get started in their hero, so the header leaves out Sign in there
 * (Joe 2026-12-05). zh: the Chinese pages get a Chinese header and footer.
 */
export const load = ({ url }: { url: URL }) => ({
	home: url.pathname === '/' || url.pathname === '/zh',
	zh: url.pathname === '/zh' || url.pathname.startsWith('/zh/')
});
