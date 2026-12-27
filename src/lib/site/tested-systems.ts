// The Linux systems Deploybot's host agent was tested on, as a test report: only what was seen on a real machine
// (Joe, 2026-12-25). Add a system only after its test. The step history is in bot-agent
// docs/tested-systems.md.
// The landing page (about-en.ts, about-zh.ts) and static/llms.txt name the same systems.

/** The latest bot-agent version, once it was tested; the page names no older one (Joe, 2026-12-26). */
export const TESTED_AGENT = '0.2.26';

/** The systems that were tested: the columns of the machines table. */
export const TESTED_SYSTEMS = ['Ubuntu 26.04.1 LTS', 'Debian 13', 'AlmaLinux 10.3', 'SUSE Linux Enterprise Server 16.0'] as const;

/** What does not work with SELinux on with TESTED_AGENT (DD 1o0t). Remove it only after bot-agent's next release has passed
 *  both steps on AlmaLinux and SUSE, and change static/llms.txt and the note in Docs.svelte with it. */
export const SELINUX_LIMITS = ['web addresses', 'files mounted into a container'];

/** The table people see first: one row a system, one column a processor type. A cell is the
 *  bot-agent version that works there; "Not tested" keeps a place (Joe, 2026-12-26). `limited` marks the
 *  systems that SELINUX_LIMITS is about; the page says it once, under the table (Joe, 2026-12-27). */
export const TESTED_SUMMARY: { system: string; amd64: string; arm64: string; limited?: true }[] = [
	{ system: 'Ubuntu 26.04.1 LTS', amd64: TESTED_AGENT, arm64: TESTED_AGENT },
	{ system: 'Debian 13', amd64: TESTED_AGENT, arm64: TESTED_AGENT },
	{ system: 'AlmaLinux 10.3', amd64: TESTED_AGENT, arm64: TESTED_AGENT, limited: true },
	{ system: 'SUSE Linux Enterprise Server 16.0', amd64: TESTED_AGENT, arm64: TESTED_AGENT, limited: true },
	{ system: 'Amazon Linux', amd64: 'Not tested', arm64: 'Not tested' }
];

/** The machines, the same on AMD64 and ARM64. Cells follow the order of TESTED_SYSTEMS. */
export const TESTED_SETUP: { label: string; cells: string[] }[] = [
	{ label: 'Kernel', cells: ['7.0', '6.12', '6.12', '6.12'] },
	{ label: 'systemd', cells: ['259', '257', '257', '257'] },
	{ label: 'Docker', cells: ['29.1.3', '26.1.5', '29.10.2', '29.7.2'] },
	{ label: 'SELinux', cells: ['Not used', 'Not used', 'Enforcing', 'Enforcing'] }
];
