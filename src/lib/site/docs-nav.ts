// The docs pages in English, which each of them lists beside its own sections (docs/site.md, "Docs navigation").
import { DD_WORKER_GUIDE_PATH, DOCS_PATH, SECURITY_PATH } from './links';

export const DOCS_PAGES = [
	{ href: DOCS_PATH, label: 'Overview' },
	{ href: SECURITY_PATH, label: 'Security' },
	{ href: DD_WORKER_GUIDE_PATH, label: 'Defect Drainer worker' }
];
