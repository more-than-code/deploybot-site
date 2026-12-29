// What the built pages may carry and name; `pnpm guard` runs Product Kit's site-check with it (docs/site.md, "Tests").
// Cloudflare adds its Web Analytics script when it serves the site, after this check, so it is not listed.

const docsPages = [
	'docs.html',
	'docs/security.html',
	'guides/defect-drainer-worker.html',
	'zh-cn/install.html',
	'zh-cn/security.html',
	'zh-tw/install.html',
	'zh-tw/security.html'
];

/** @type {import('@more-than-code/product-kit-site-check').Settings} */
export default {
	origin: 'https://deploybot.dev',
	// GoatCounter page-view counting (Joe, 2026-12-13): `site-check count` puts its script on every page after the build.
	goatcounter: 'deploybot',
	// Product Kit's script that marks the section being read, on the docs pages only (docs/site.md, "Docs navigation").
	scripts: [
		{ tag: '<script src="/docs-nav.js" defer=""></script>', pages: docsPages },
		// Product Kit's script that counts video plays, on the video's own page only (docs/site.md, "The hero's video").
		{ tag: '<script src="/video-count.js" defer=""></script>', pages: ['video/player.html'] },
		// Product Kit's script of the assistant's panel, wherever its button is (docs/site.md, "The assistant").
		{ tag: '<script src="/site-chat.js" defer=""></script>', pages: ['index.html', 'zh-cn.html', 'zh-tw.html', ...docsPages] }
	],
	// The assistant, which Product Kit's button opens in a frame.
	chat: 'https://demo.deploybot.dev/ask',
	urls: [
		'https://console.deploybot.dev',
		'https://demo.deploybot.dev/', // the public demo
		'https://mcp.deploybot.dev',
		'https://api.deploybot.dev',
		'https://github.com/more-than-code/',
		'https://defectdrainer.com/', // the sister products in the footer
		'https://skillforgecloud.com/',
		/https:\/\/www\.privacy\.org\.nz\/?/ // the Privacy Policy's regulator link, that page only
	],
	// Product Kit's shared frame on every page: docs/site.md, "Frame" and "Landing page sections".
	frame: {
		name: 'Deploybot',
		links: [{ label: 'Docs', href: '/docs' }],
		languages: {
			'zh-CN': {
				home: '/zh-cn',
				links: [
					{ label: '在中国大陆使用', href: '/zh-cn#region-title' },
					{ label: '安装指南', href: '/zh-cn/install' }
				]
			},
			'zh-TW': {
				home: '/zh-tw',
				links: [
					{ label: '開始之前', href: '/zh-tw#region-title' },
					{ label: '安裝指南', href: '/zh-tw/install' }
				]
			}
		},
		github: 'https://github.com/more-than-code/bot-control-plane',
		signIn: 'https://console.deploybot.dev/signin',
		email: 'support@deploybot.dev',
		source: 'https://github.com/more-than-code/deploybot-site',
		sections: ['hero-title', 'value', 'how-it-works', 'fit', 'limits', 'source', 'start']
	}
};
