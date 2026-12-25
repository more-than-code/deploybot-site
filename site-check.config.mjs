// What the built pages may carry and name; `pnpm guard` runs Product Kit's site-check with it (docs/site.md, "Tests").
// Cloudflare adds its Web Analytics script when it serves the site, after this check, so it is not listed.

/** @type {import('@more-than-code/product-kit-site-check').Settings} */
export default {
	origin: 'https://deploybot.dev',
	// GoatCounter page-view counting (Joe, 2026-12-13): `site-check count` puts its script on every page after the build.
	goatcounter: 'deploybot',
	urls: [
		'https://console.deploybot.dev',
		'https://mcp.deploybot.dev',
		'https://api.deploybot.dev',
		'https://github.com/more-than-code/',
		/https:\/\/www\.privacy\.org\.nz\/?/ // the Privacy Policy's regulator link, that page only
	]
};
