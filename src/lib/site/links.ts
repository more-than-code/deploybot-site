// Links for the public site (deploybot.dev): a static site on Cloudflare Pages, separate from the
// console (umbrella docs/spec-site-pages.md).

/** The console's sign-in page. Absolute: the site and the console are separate hosts. */
export const SIGN_IN_URL = 'https://console.deploybot.dev/signin';

/** The public demo: a visitor's own spot on a real server for 10 minutes, without an account (bot-control-plane `demo/`). */
export const DEMO_URL = 'https://demo.deploybot.dev/';

/** The assistant for visitors: the page that the landing pages' button opens in a frame (docs/site.md, "The assistant"). */
export const CHAT_URL = `${DEMO_URL}ask`;

export const SUPPORT_EMAIL = 'support@deploybot.dev';

/**
 * Public source repos, optionally a folder in one (bot-control-plane holds api/, mcp/ and console/).
 * Links use main, the latest release (each repo's default branch); dev is work in progress.
 */
export const REPO_URL = (repo: string, dir?: string) =>
	`https://github.com/more-than-code/${repo}/tree/main${dir ? `/${dir}` : ''}`;

/** Where the install was tested, step by step (bot-agent, on main). */
export const TESTED_REPORT_URL = 'https://github.com/more-than-code/bot-agent/blob/main/docs/tested-systems.md';

/** This site's repo (its README is the product overview); linked from the footer as Site source. */
export const GITHUB_URL = 'https://github.com/more-than-code/deploybot-site';

/** The README's full feature list; /docs has only the short one. */
export const FEATURES_URL = `${GITHUB_URL}#what-else-it-does`;

/** The sister products the footer lists; each lists Deploybot too (Joe, 2026-12-27). */
export const DEFECT_DRAINER_URL = 'https://defectdrainer.com/';
export const SKILL_FORGE_URL = 'https://skillforgecloud.com/';

/** Docs: setup and technical detail, linked from the header and the landing page (DD egjx). */
export const DOCS_PATH = '/docs';

/** Security layers and getting back in, in each language (DD n5ok, Joe 2026-12-26). */
export const SECURITY_PATH = `${DOCS_PATH}/security`;
export const ZH_CN_SECURITY_PATH = '/zh-cn/security';
export const ZH_TW_SECURITY_PATH = '/zh-tw/security';

/**
 * The header's GitHub link: the main application repo (API, console, MCP server). The host agent's repo,
 * bot-agent, is on /docs beside it (Joe 2026-12-05).
 */
export const APP_REPO_URL = 'https://github.com/more-than-code/bot-control-plane';

/** The server's documentation, on main like the repo links. */
export const SERVER_GUIDE_URL = `${APP_REPO_URL}/blob/main/README.md`;
export const MCP_GUIDE_URL = `${APP_REPO_URL}/blob/main/mcp/README.md`;
export const API_CONTRACT_URL = `${APP_REPO_URL}/blob/main/docs/contracts/api-v1.md`;
export const CHANGELOG_URL = `${APP_REPO_URL}/blob/main/CHANGELOG.md`;

/** The bot-agent install guide, on main like the repo links. */
export const INSTALL_GUIDE_URL = 'https://github.com/more-than-code/bot-agent/blob/main/docs/install.md';

/** The guide for running Defect Drainer's worker on a Deploybot host (DD gkhy, Joe 2026-12-06). */
export const DD_WORKER_GUIDE_PATH = '/guides/defect-drainer-worker';

/** The worker's own repo and host setup guide: the authority for installing and upgrading it. */
export const DD_WORKER_REPO_URL = 'https://github.com/more-than-code/defect-drainer-worker';
export const DD_WORKER_SETUP_URL = `${DD_WORKER_REPO_URL}/blob/main/docs/host-setup.md`;

/** The install guide's section on host config files (the runner.toml rules). */
export const HOST_FILES_GUIDE_URL = `${INSTALL_GUIDE_URL}#host-config-files`;

/** The public site's origin (the apex). Canonical, og:url and sitemap URLs use it on every host, pages.dev included. */
export const SITE_URL = 'https://deploybot.dev';

/** The hosted MCP server (llms.txt "Connect an MCP client" names the same URL). */
export const MCP_URL = 'https://mcp.deploybot.dev/mcp';

/** What a visitor pastes into their agent so it reads the site's guide for agents. */
export const LLMS_PROMPT = `Read ${SITE_URL}/llms.txt and help me set up Deploybot.`;

/**
 * The Chinese pages: an overview and an install guide each in Simplified (written for mainland China) and
 * Traditional (Taiwan's terms) (DD a8fm).
 */
export const ZH_CN_PATH = '/zh-cn';
export const ZH_CN_INSTALL_PATH = '/zh-cn/install';
export const ZH_TW_PATH = '/zh-tw';
export const ZH_TW_INSTALL_PATH = '/zh-tw/install';

/** bot-agent's latest release (the bundle a host is installed from). */
export const RELEASES_URL = 'https://github.com/more-than-code/bot-agent/releases/latest';

/** The enrol server URL of the hosted service, as in llms.txt. */
export const ENROL_SERVER_URL = 'wss://api.deploybot.dev';

/** What a Chinese-speaking visitor pastes into their agent. */
export const LLMS_PROMPT_CN = `请阅读 ${SITE_URL}/llms.txt，帮我配置 Deploybot。`;
export const LLMS_PROMPT_TW = `請閱讀 ${SITE_URL}/llms.txt，幫我設定 Deploybot。`;
export const INSTALL_PROMPT_CN = `请阅读 ${SITE_URL}${ZH_CN_INSTALL_PATH} 和 ${SITE_URL}/llms.txt，帮我把服务器 <host> 接入 Deploybot 项目 <slug>。`;
export const INSTALL_PROMPT_TW = `請閱讀 ${SITE_URL}${ZH_TW_INSTALL_PATH} 和 ${SITE_URL}/llms.txt，幫我把伺服器 <host> 加入 Deploybot 專案 <slug>。`;

/** The same page in each language, for hreflang on every one of them. The guides have no English page here. */
export const HOME_ALTERNATES = [
	{ lang: 'en', path: '/' },
	{ lang: 'zh-Hans', path: ZH_CN_PATH },
	{ lang: 'zh-Hant', path: ZH_TW_PATH },
	{ lang: 'x-default', path: '/' }
];
export const INSTALL_ALTERNATES = [
	{ lang: 'zh-Hans', path: ZH_CN_INSTALL_PATH },
	{ lang: 'zh-Hant', path: ZH_TW_INSTALL_PATH }
];
export const SECURITY_ALTERNATES = [
	{ lang: 'en', path: SECURITY_PATH },
	{ lang: 'zh-Hans', path: ZH_CN_SECURITY_PATH },
	{ lang: 'zh-Hant', path: ZH_TW_SECURITY_PATH },
	{ lang: 'x-default', path: SECURITY_PATH }
];
