<script lang="ts" module>
	/** The headings below, for the page's navigation. */
	export const sections = [
		{ id: 'why', label: 'Why it is not a catalog entry' },
		{ id: 'need', label: 'What you need' },
		{ id: 'install', label: '1. Install the worker on the host' },
		{ id: 'files', label: '2. Let Deploybot manage the two files' },
		{ id: 'edit', label: '3. Edit the files from the console' },
		{ id: 'host', label: 'What stays on the host' }
	];
</script>

<script lang="ts">
	// Guide: Defect Drainer's worker on a Deploybot host (DD gkhy, Joe 2026-12-06: the worker stays a
	// host service; Deploybot manages its two config files). The worker's own guide is the authority
	// for install and upgrade, so this page links to it and repeats none of its commands.
	import { WayBack } from '@more-than-code/product-kit-site';
	import { DD_WORKER_REPO_URL, DD_WORKER_SETUP_URL, DOCS_PATH, HOST_FILES_GUIDE_URL, SIGN_IN_URL } from './links';

	// Typography as Tailwind child selectors (no typography plugin), as on the legal pages.
	const prose = [
		'max-w-3xl pt-1 pb-6 leading-relaxed',
		'[&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold',
		'[&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6',
		'[&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6',
		'[&_code]:font-mono [&_code]:text-[0.9em]',
		'[&_pre]:bg-muted [&_pre]:mt-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:px-3 [&_pre]:py-2 [&_pre]:text-xs',
		'[&_a]:text-primary [&_a]:rounded-sm [&_a]:break-words [&_a]:underline [&_a]:underline-offset-4',
		'[&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-ring'
	].join(' ');

	/** The runner.toml lines, as in the bot-agent install guide (Host config files). */
	const HOST_FILES = `host_files        = ["dd-policy=/etc/dd-worker/policy.toml", "dd-secrets=/etc/dd-worker/secrets.env"]
host_file_modes   = ["dd-policy:0644", "dd-secrets:0600"]
host_file_secret  = ["dd-secrets"]
host_file_units   = ["dd-policy:dd-worker.service", "dd-secrets:dd-worker.service"]
host_file_run_as  = ["dd-policy:dd-worker", "dd-secrets:dd-worker"]
host_file_checks  = ["dd-policy:/usr/local/bin/dd-worker policy check --file -", "dd-secrets:/usr/local/bin/dd-worker secrets check --file -"]
host_file_health  = ["dd-policy:/usr/local/bin/dd-worker health --wait 30s", "dd-secrets:/usr/local/bin/dd-worker health --wait 30s"]
host_file_idle    = ["dd-policy:/usr/local/bin/dd-worker health --idle", "dd-secrets:/usr/local/bin/dd-worker health --idle"]`;

	const APPLY = `sudo ./install.sh upgrade --runner
sudo systemctl restart bot-agent`;
</script>

<WayBack href={DOCS_PATH} label="Docs" />
<article class={prose}>
	<h1 class="text-3xl font-semibold tracking-tight">Run a Defect Drainer worker on a Deploybot host</h1>
	<p>
		<a href={DD_WORKER_REPO_URL}>dd-worker</a> is Defect Drainer's open-source worker (Apache-2.0). It runs
		coding-agent jobs on a host you own. You install it on the host once, as a system service. After that you
		edit its policy and its API key from the Deploybot console, on any device.
	</p>

	<h2 id="why">Why it is not a catalog entry</h2>
	<p>
		Catalog entries are containers and programs that Deploybot starts. The worker is neither: it fences each job
		off with the host's own sandbox, resource limits and system-call filter, and those do not work inside a
		container. So the worker keeps its own installer, and Deploybot manages only its two config files.
	</p>

	<h2 id="need">What you need</h2>
	<ul>
		<li>A host enrolled in Deploybot with bot-agent 0.2.14 or later and its root runner.</li>
		<li>To be an owner or admin of the host's Deploybot organization.</li>
		<li>A Defect Drainer organization where an admin can add a worker.</li>
		<li>Root on the host for the steps on this page. They are done once.</li>
	</ul>

	<h2 id="install">1. Install the worker on the host</h2>
	<p>
		Follow the <a href={DD_WORKER_SETUP_URL}>worker's host setup guide</a>: install version 0.2.0-rc8 or later,
		write a policy, set the API key, enrol the host and start the service. That leaves
		<code>/etc/dd-worker/policy.toml</code> and <code>/etc/dd-worker/secrets.env</code> on the host, owned by
		root. Deploybot never creates these files or changes their owner.
	</p>

	<h2 id="files">2. Let Deploybot manage the two files</h2>
	<p>Add these lines to <code>/etc/bot-agent/runner.toml</code> on the host:</p>
	<pre><code>{HOST_FILES}</code></pre>
	<p>
		Then, from the folder that holds bot-agent's <code>install.sh</code>, give the runner write access to
		<code>/etc/dd-worker</code> and restart the agent:
	</p>
	<pre><code>{APPLY}</code></pre>
	<p>
		A mistake in these lines turns off programs and containers on the host until it is fixed. The
		<a href={HOST_FILES_GUIDE_URL}>install guide</a> shows how to check the file first and lists every rule.
	</p>

	<h2 id="edit">3. Edit the files from the console</h2>
	<ol>
		<li><a href={SIGN_IN_URL}>Sign in</a>, open the host and choose the Config files tab.</li>
		<li>
			<code>dd-policy</code> is the worker's policy: which organizations, repositories and models it accepts, and
			its limits. Each save is kept as a version you can compare.
		</li>
		<li>
			<code>dd-secrets</code> holds the API key. You set or remove keys; the console never shows a value.
		</li>
		<li>
			Apply sends the file to the host. The worker's own command checks it, the service restarts, and Deploybot
			waits until the worker is healthy. If any step fails, the previous file comes back on its own.
		</li>
	</ol>
	<p>
		While a job is running, the console says so and offers Apply anyway, which interrupts the job. Only organization
		owners and admins can read or change these files.
	</p>

	<h2 id="host">What stays on the host</h2>
	<p>
		Installing, upgrading and removing the worker, and updating Claude Code and the system packages it uses, are
		done on the host as root. Deploybot does not install or upgrade the worker.
	</p>
</article>
