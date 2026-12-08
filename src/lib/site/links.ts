// Links for the public site (deploybot.dev): a static site on Cloudflare Pages, separate from the
// console (umbrella docs/spec-site-pages.md).

/** The console's sign-in page. Absolute: the site and the console are separate hosts. */
export const SIGN_IN_URL = 'https://console.deploybot.dev/signin';

export const SUPPORT_EMAIL = 'support@deploybot.dev';

/**
 * Public source repos, optionally a folder in one (bot-control-plane holds api/, mcp/ and console/).
 * Links use main, the latest release (each repo's default branch); dev is work in progress.
 */
export const REPO_URL = (repo: string, dir?: string) =>
	`https://github.com/more-than-code/${repo}/tree/main${dir ? `/${dir}` : ''}`;

/** This site's repo (its README is the product overview); linked from the footer as Site source. */
export const GITHUB_URL = 'https://github.com/more-than-code/deploybot-site';

/**
 * The header's GitHub link: the main application repo (API, console, MCP server). The host agent's repo,
 * bot-agent, is in the Open source section beside it (Joe 2026-12-05).
 */
export const APP_REPO_URL = 'https://github.com/more-than-code/bot-control-plane';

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
