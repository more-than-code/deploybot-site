<script lang="ts">
	// The hero's cycle: how one change goes from an AI agent's request to a healthy service. Five stages
	// round a ring, each with its own hue from the theme's chart tokens (cool to warm, green at the end for
	// "healthy"). Pointing at, tapping or focusing a stage lifts it with a glow in its own hue and shows what
	// happens there in the panel under the ring; with nothing picked the panel explains the centre. CSS only
	// (:hover, :focus and :has): the site ships no client JavaScript. Every sentence must match the latest
	// release (bot-control-plane CHANGELOG.md, static/llms.txt).
	type Part = string | { code: string };
	type Stage = { id: string; n: string; title: string; note: string; detail: Part[] };

	const stages: Stage[] = [
		{
			id: 'ask',
			n: '01',
			title: 'Ask',
			note: 'any MCP client',
			detail: [
				'Your AI agent asks through Deploybot’s MCP tools, such as ',
				{ code: 'deploy_entry' },
				', signed in as you. There is no shell tool and no file tool.'
			]
		},
		{
			id: 'plan',
			n: '02',
			title: 'Plan',
			note: 'catalog only',
			detail: [
				'Deploybot answers with a plan, not an action: what will run, and on which host. Only entries in your project’s catalog can run; anything else is refused.'
			]
		},
		{
			id: 'confirm',
			n: '03',
			title: 'Confirm',
			note: 'you say yes',
			detail: [
				'Nothing changes until you agree and the agent calls ',
				{ code: 'confirm' },
				' with that plan’s key. Every change is recorded in the audit log.'
			]
		},
		{
			id: 'deploy',
			n: '04',
			title: 'Deploy',
			note: 'on your hosts',
			detail: [
				'The agent on your host, which dials out so the host opens no ports, pulls the image and starts it. The host’s own root-owned allowlist decides what may run there, and the server cannot change it.'
			]
		},
		{
			id: 'check',
			n: '05',
			title: 'Check',
			note: 'health-gated',
			detail: [
				'The deploy waits for Docker health or your HTTP or TCP checks. If the new container is unhealthy, the previous one comes back, and the deploy’s log is kept so you can see why.'
			]
		}
	];
	const hub: Part[] = [
		'Your MCP client works with your role in each project, and no more. The AI never holds an SSH key, a cloud token or your secret values.'
	];

	const C = 200;
	const R_OUT = 186;
	const R_IN = 108;
	const GAP = 2.5; // degrees between segments
	const point = (r: number, deg: number) => {
		const rad = ((deg - 90) * Math.PI) / 180;
		return `${(C + r * Math.cos(rad)).toFixed(1)} ${(C + r * Math.sin(rad)).toFixed(1)}`;
	};
	const span = 360 / stages.length;
	const segments = stages.map((stage, i) => {
		const a0 = i * span - span / 2 + GAP / 2;
		const a1 = a0 + span - GAP;
		const mid = (a0 + a1) / 2;
		const d = `M ${point(R_OUT, a0)} A ${R_OUT} ${R_OUT} 0 0 1 ${point(R_OUT, a1)} L ${point(R_IN, a1)} A ${R_IN} ${R_IN} 0 0 0 ${point(R_IN, a0)} Z`;
		const [lx, ly] = point((R_OUT + R_IN) / 2, mid).split(' ').map(Number);
		return { ...stage, d, lx, ly };
	});
</script>

{#snippet text(parts: Part[])}
	{#each parts as part, i (i)}{#if typeof part === 'string'}{part}{:else}<code class="font-mono text-[0.9em]"
				>{part.code}</code
			>{/if}{/each}
{/snippet}

<figure class="cycle mx-auto w-full max-w-[420px]">
	<svg
		class="h-auto w-full overflow-visible"
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 400 400"
		role="group"
		aria-labelledby="cycle-title"
		aria-describedby="cycle-desc"
		font-family="Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
	>
		<title id="cycle-title">One change with Deploybot</title>
		<desc id="cycle-desc"
			>A cycle of five stages. Ask: any MCP client asks for a change. Plan: Deploybot plans it, from your catalog
			only. Confirm: nothing changes until you say yes. Deploy: it runs on your hosts. Check: the deploy waits
			for health checks, and an unhealthy deploy rolls back. In the centre: Deploybot acts as you, and the AI
			never gets the keys. Focus a stage for what happens there.</desc
		>
		{#each segments as s (s.id)}
			<g
				class={`step step-${s.id}`}
				tabindex="0"
				role="button"
				aria-label={`${s.n} ${s.title}: ${s.note}`}
				aria-describedby={`cycle-detail-${s.id}`}
			>
				<path class="seg" d={s.d} stroke-width="1.5" />
				<text class="num" x={s.lx} y={s.ly - 16} text-anchor="middle" font-size="10" font-weight="600">{s.n}</text>
				<text class="ink" x={s.lx} y={s.ly + 2} text-anchor="middle" font-size="16" font-weight="600">{s.title}</text>
				<text class="muted" x={s.lx} y={s.ly + 18} text-anchor="middle" font-size="10.5">{s.note}</text>
			</g>
		{/each}
		<g aria-hidden="true">
			<circle class="hub" cx={C} cy={C} r={R_IN - 10} stroke-width="1.5" />
			<text class="ink" x={C} y={C - 14} text-anchor="middle" font-size="15" font-weight="600">Acts as you.</text>
			<text class="ink" x={C} y={C + 6} text-anchor="middle" font-size="15" font-weight="600">No keys for the AI.</text>
			<text class="back" x={C} y={C + 32} text-anchor="middle" font-size="11" font-weight="600">Unhealthy?</text>
			<text class="back" x={C} y={C + 47} text-anchor="middle" font-size="11" font-weight="600">Rolled back.</text>
		</g>
	</svg>
	<div class="details bg-card mt-3 rounded-xl border text-sm">
		<p class="detail detail-hub">
			<span class="font-semibold">Acts as you.</span>
			{@render text(hub)}
		</p>
		{#each stages as s (s.id)}
			<p id={`cycle-detail-${s.id}`} class={`detail detail-${s.id}`}>
				<span class="text-muted-foreground mr-1 text-xs font-semibold">{s.n}</span>
				<span class="font-semibold">{s.title}.</span>
				{@render text(s.detail)}
			</p>
		{/each}
	</div>
	<figcaption class="text-muted-foreground mt-2 text-center text-sm">
		A deploy from your AI agent goes round this loop. Point at or tap a step to see what happens.
	</figcaption>
</figure>

<style>
	svg {
		font-family: inherit;
	}
	.seg {
		fill-opacity: 0.16;
		stroke-opacity: 0.9;
		transition:
			fill-opacity 200ms ease,
			stroke-width 200ms ease,
			filter 200ms ease;
	}
	.step {
		--hue: var(--primary);
		cursor: pointer;
		outline: none;
		transition:
			transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
			opacity 200ms ease;
	}
	.step .seg {
		fill: var(--hue);
		stroke: var(--hue);
	}
	.step-ask {
		--hue: var(--chart-2);
		--lift: translate(0px, -7px);
	}
	.step-plan {
		--hue: var(--chart-1);
		--lift: translate(6.7px, -2.2px);
	}
	.step-confirm {
		--hue: var(--chart-3);
		--lift: translate(4.1px, 5.7px);
	}
	.step-deploy {
		--hue: var(--primary);
		--lift: translate(-4.1px, 5.7px);
	}
	.step-check {
		--hue: var(--status-up);
		--lift: translate(-6.7px, -2.2px);
	}
	/* The active stage lifts outward along its own radius and glows in its hue; the others step back. */
	.step:hover,
	.step:focus {
		transform: var(--lift);
	}
	.step:hover .seg,
	.step:focus .seg {
		fill-opacity: 0.3;
		filter: drop-shadow(0 0 8px var(--hue));
	}
	.step:focus-visible .seg {
		stroke-width: 3;
	}
	.cycle:has(.step:hover) .step:not(:hover),
	.cycle:not(:has(.step:hover)):has(.step:focus) .step:not(:focus) {
		opacity: 0.7;
	}
	.hub {
		fill: var(--card);
		stroke: var(--border);
	}
	.ink {
		fill: var(--foreground);
	}
	.muted,
	.num {
		fill: var(--muted-foreground);
	}
	.back {
		fill: var(--status-up);
	}

	/* The panel: every text sits in the same grid cell, so the panel is as tall as the longest one and
	   nothing below it moves. The centre's text shows until a stage is picked; a hovered stage wins over a
	   focused one. */
	.details {
		display: grid;
		border-left-width: 3px;
		transition: border-color 200ms ease;
	}
	.detail {
		grid-area: 1 / 1;
		padding: 0.75rem 1rem;
		visibility: hidden;
		opacity: 0;
		transition:
			opacity 180ms ease,
			visibility 0s linear 180ms;
	}
	.detail-hub,
	.cycle:has(.step-ask:hover) .detail-ask,
	.cycle:has(.step-plan:hover) .detail-plan,
	.cycle:has(.step-confirm:hover) .detail-confirm,
	.cycle:has(.step-deploy:hover) .detail-deploy,
	.cycle:has(.step-check:hover) .detail-check,
	.cycle:not(:has(.step:hover)):has(.step-ask:focus) .detail-ask,
	.cycle:not(:has(.step:hover)):has(.step-plan:focus) .detail-plan,
	.cycle:not(:has(.step:hover)):has(.step-confirm:focus) .detail-confirm,
	.cycle:not(:has(.step:hover)):has(.step-deploy:focus) .detail-deploy,
	.cycle:not(:has(.step:hover)):has(.step-check:focus) .detail-check {
		visibility: visible;
		opacity: 1;
		transition: opacity 180ms ease;
	}
	.cycle:has(.step:hover) .detail-hub,
	.cycle:has(.step:focus) .detail-hub {
		visibility: hidden;
		opacity: 0;
	}
	.cycle:has(.step-ask:hover),
	.cycle:not(:has(.step:hover)):has(.step-ask:focus) {
		--panel: var(--chart-2);
	}
	.cycle:has(.step-plan:hover),
	.cycle:not(:has(.step:hover)):has(.step-plan:focus) {
		--panel: var(--chart-1);
	}
	.cycle:has(.step-confirm:hover),
	.cycle:not(:has(.step:hover)):has(.step-confirm:focus) {
		--panel: var(--chart-3);
	}
	.cycle:has(.step-deploy:hover),
	.cycle:not(:has(.step:hover)):has(.step-deploy:focus) {
		--panel: var(--primary);
	}
	.cycle:has(.step-check:hover),
	.cycle:not(:has(.step:hover)):has(.step-check:focus) {
		--panel: var(--status-up);
	}
	.details {
		border-left-color: var(--panel, var(--border));
	}

	@media (prefers-reduced-motion: reduce) {
		.step,
		.seg,
		.details,
		.detail {
			transition: none;
		}
		.step:hover,
		.step:focus {
			transform: none;
		}
	}
</style>
