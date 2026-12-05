// No client JavaScript: every page is rendered once at build time (spec-site-pages §3.1).
export const prerender = true;
export const csr = false;
export const trailingSlash = 'never';

/** The About page (/) has Get started in its hero, so the header leaves out Sign in there (Joe 2026-12-05). */
export const load = ({ url }: { url: URL }) => ({ home: url.pathname === '/' });
