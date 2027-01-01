import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

// Joe 2026-10-26 (spec-release-v0218 §2.5): https://deploybot.dev/llms.txt, served from static/.
const LLMS = readFileSync(new URL('../static/llms.txt', import.meta.url), 'utf8');

test('llms.txt starts with the Deploybot heading and the pitch', () => {
	assert.ok(LLMS.startsWith('# Deploybot\n\n> Deploybot lets any AI agent that speaks MCP run your own servers'));
	assert.ok(LLMS.includes('https://mcp.deploybot.dev/mcp'));
});

test('llms.txt names no retired hosts and claims no macOS support', () => {
	assert.doesNotMatch(LLMS, /api2\.|console2\.|macos|mac mini/i);
});

test('llms.txt links point at main, the latest release', () => {
	assert.doesNotMatch(LLMS, /\/blob\/dev\//);
	assert.match(LLMS, /bot-agent\/blob\/main\/docs\/install\.md/);
});

test('llms.txt sends AI agents to the short enrol runbook and gives a generic Streamable HTTP config', () => {
	assert.ok(LLMS.includes('https://github.com/more-than-code/bot-agent/blob/main/docs/enrol-agent.md'));
	assert.ok(LLMS.includes('{ "mcpServers": { "deploybot": { "url": "https://mcp.deploybot.dev/mcp" } } }'));
});

test('llms.txt links the server parts in bot-control-plane, not the retired repos', () => {
	for (const path of ['README.md', 'api/README.md', 'mcp/README.md', 'console/README.md', 'docs/contracts/api-v1.md']) {
		assert.ok(LLMS.includes(`https://github.com/more-than-code/bot-control-plane/blob/main/${path}`), path);
	}
	assert.doesNotMatch(LLMS, /more-than-code\/(bot-api-server|bot-mcp-server|bot-console)\b/);
});

test('llms.txt sends secrets through one-time console pages, never chat', () => {
	assert.ok(!LLMS.includes('Secrets belong in env sets entered in the web console'));
	const rule =
		'Never ask the user to paste a secret into chat. Use `request_env_value` or `request_file`; the user fills it on a one-time console page, and you poll `get_env_value_request` / `get_file_request`.';
	const safety = LLMS.slice(LLMS.indexOf('## How the safety model works'), LLMS.indexOf('## Instructions for AI agents'));
	const instructions = LLMS.slice(LLMS.indexOf('## Instructions for AI agents'), LLMS.indexOf('## Connect an MCP client'));
	assert.ok(safety.includes(rule), 'safety model');
	assert.ok(instructions.includes(rule), 'instructions');
	assert.ok(instructions.includes('Call `whats_new` when a tool you expect is missing or behaves differently.'));
});

// Every tool of the latest server release, v0.2.79 (bot-control-plane mcp/server_test.go at the tag).
const RELEASED_TOOLS = [
	'list_orgs', 'list_projects', 'list_hosts', 'list_services', 'query_metrics', 'list_processes',
	'service_health_history', 'get_health_checks', 'host_snapshot', 'probe_service', 'list_catalog', 'run_entry',
	'stop_entry', 'restart_entry', 'deploy_entry', 'rollback_entry', 'remove_entry', 'set_health_checks',
	'create_catalog_entry', 'update_catalog_entry', 'delete_catalog_entry', 'clone_catalog_entry',
	'get_catalog_entry', 'set_entry_image', 'list_image_tags', 'deploy_history', 'confirm', 'entry_logs',
	'entry_status', 'create_env_set', 'list_env_sets', 'request_env_value', 'get_env_value_request',
	'request_file', 'get_file_request', 'connect_registry', 'get_registry_connect_request', 'propose_setup',
	'get_setup_request', 'request_env_copy', 'get_env_copy_request', 'check_readiness', 'image_access',
	'host_policy_snippet', 'update_env_set', 'delete_env_set', 'shared_network_snippet', 'whats_new',
	'set_routes', 'list_routes', 'list_domains', 'add_domain', 'verify_domain', 'list_problems',
	'upgrade_agent', 'get_alert_settings', 'set_alert_settings', 'host_disk_usage', 'check_host',
	'list_databases', 'run_database_backup', 'request_backup_storage', 'withdraw_request', 'request_database_setup', 'get_database_request',
	'list_database_backups', 'run_restore_test', 'request_restore', 'request_database_move',
	'create_org', 'create_project', 'request_removal', 'get_removal_request',
	'request_unlock', 'get_unlock_request', 'request_host_approval', 'get_host_approval_request',
	'send_report', 'request_sql_access', 'request_sql_change', 'get_sql_request', 'run_sql',
	'how_to', 'request_volume_copy', 'get_volume_copy_request',
	'request_host_session', 'run_host_command', 'get_host_session', 'end_host_session', 'request_host_command', 'get_host_command',
	'get_log_limit', 'set_log_limit'
];

test('llms.txt lists the released MCP tools, with env-set and route edits under plan and confirm', () => {
	const tools = LLMS.slice(LLMS.indexOf('## MCP tools'), LLMS.indexOf('## Public addresses'));
	const named = new Set([...tools.matchAll(/`([^`]+)`/g)].map((match) => match[1]));
	assert.deepEqual([...named].sort(), [...RELEASED_TOOLS].sort());
	const change = tools.split('\n').find((line) => line.startsWith('- Change, with plan and confirm:')) ?? '';
	for (const name of [
		'deploy_entry', 'rollback_entry', 'run_entry', 'stop_entry', 'restart_entry', 'remove_entry',
		'set_health_checks', 'create_catalog_entry', 'update_catalog_entry', 'set_entry_image',
		'clone_catalog_entry', 'delete_catalog_entry', 'create_env_set', 'update_env_set', 'delete_env_set',
		'set_routes', 'upgrade_agent'
	]) {
		assert.ok(change.includes(`\`${name}\``), name);
	}
});

test('llms.txt says who can use SSH sessions and the terminal today', () => {
	assert.ok(LLMS.includes('Today only the owner of the hosted service can use any of them, on their own hosts.'));
	assert.ok(LLMS.includes('not open to other accounts or to a self-hosted server yet'));
});

test('llms.txt explains public addresses: agents add and verify a domain, only the user assigns it, routes go through set_routes', () => {
	const part = LLMS.slice(LLMS.indexOf('## Public addresses'), LLMS.indexOf('## Database backups'));
	assert.ok(part.startsWith('## Public addresses\n'));
	assert.ok(part.includes('No MCP tool assigns a domain or turns the edge on by itself'));
	assert.ok(part.includes('`propose_setup` then proposes which project uses which name, and only the user approves that'));
	assert.ok(part.includes('`set_routes`') && part.includes('`list_routes`'));
	assert.ok(part.includes('client IPs from Cloudflare') && part.includes('no-store paths'));
	assert.ok(part.includes('pending') && part.includes('live'));
	assert.ok(LLMS.includes('catalog, env-set and route edits'));
});

test('llms.txt links the Defect Drainer worker guide and says host config files are console-only', () => {
	const part = LLMS.slice(LLMS.indexOf('## Guides'), LLMS.indexOf('## Features'));
	assert.ok(part.startsWith('## Guides\n'));
	assert.ok(part.includes('(https://deploybot.dev/guides/defect-drainer-worker)'));
	assert.ok(part.includes('not a catalog entry'));
	assert.ok(part.includes('There is no MCP tool for host config files.'));
});

test('llms.txt has the user run the setup, and never asks for access to the host', () => {
	const part = LLMS.slice(LLMS.indexOf('## Add a host'), LLMS.indexOf('## Guides'));
	assert.ok(part.includes('By default, prepare each setup command and let the user run it on the host'));
	assert.ok(part.includes('Do not ask for SSH or a shell.'));
	assert.ok(part.includes('only if the user offers their own access'));
});

test('llms.txt explains the components in text', () => {
	assert.ok(
		LLMS.includes(
			'## Components\n\nConsole and MCP gateway both go through the API; only the API writes PostgreSQL, where secrets are encrypted. bot-agent runs unprivileged on each host and dials out to the API, so hosts open no ports. A root runner on the host checks the root-owned /etc/bot-agent/runner.toml allowlist before it runs Docker containers or systemd units.\n'
		)
	);
});

test('robots.txt allows all crawlers and names the apex sitemap', () => {
	// Umbrella docs/spec-seo-site.md §3.4.
	assert.equal(
		readFileSync(new URL('../static/robots.txt', import.meta.url), 'utf8'),
		'User-agent: *\nAllow: /\nSitemap: https://deploybot.dev/sitemap.xml\n'
	);
});
