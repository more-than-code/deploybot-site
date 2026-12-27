// The docs pages of each language, all on one level, and the words of their navigation (docs/site.md, "Docs navigation").
import {
	DD_WORKER_GUIDE_PATH,
	DOCS_PATH,
	SECURITY_PATH,
	ZH_CN_INSTALL_PATH,
	ZH_CN_SECURITY_PATH,
	ZH_TW_INSTALL_PATH,
	ZH_TW_SECURITY_PATH
} from './links';

/** The kit's script that marks the section being read, served by src/routes/docs-nav.js. */
const script = '/docs-nav.js';

export const DOCS_EN = {
	script,
	pages: [
		{ href: DOCS_PATH, label: 'Overview' },
		{ href: SECURITY_PATH, label: 'Security' },
		{ href: DD_WORKER_GUIDE_PATH, label: 'Defect Drainer worker' }
	]
};
export const DOCS_CN = {
	script,
	pages: [
		{ href: ZH_CN_INSTALL_PATH, label: '安装指南' },
		{ href: ZH_CN_SECURITY_PATH, label: '安全' }
	],
	labels: { page: '本页内容', docs: '文档', more: '更多文档' }
};
export const DOCS_TW = {
	script,
	pages: [
		{ href: ZH_TW_INSTALL_PATH, label: '安裝指南' },
		{ href: ZH_TW_SECURITY_PATH, label: '安全' }
	],
	labels: { page: '本頁內容', docs: '文件', more: '更多文件' }
};
