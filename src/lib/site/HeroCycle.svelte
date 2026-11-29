<script lang="ts">
	// The hero's cycle: how one change goes from an AI agent's request to a healthy service. Five stages
	// round a ring, each with its own hue from the theme's chart tokens (cool to warm, green at the end for
	// "healthy"). Static SVG rendered at build time; no client JavaScript.
	const stages = [
		{ n: '01', title: 'Ask', note: 'any MCP client', hue: 'stage-ask' },
		{ n: '02', title: 'Plan', note: 'catalog only', hue: 'stage-plan' },
		{ n: '03', title: 'Confirm', note: 'you say yes', hue: 'stage-confirm' },
		{ n: '04', title: 'Deploy', note: 'on your hosts', hue: 'stage-deploy' },
		{ n: '05', title: 'Check', note: 'health-gated', hue: 'stage-check' }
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

<figure class="mx-auto w-full max-w-[420px]">
	<svg
		class="h-auto w-full"
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 400 400"
		role="img"
		aria-labelledby="cycle-title"
		aria-describedby="cycle-desc"
		font-family="Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
	>
		<title id="cycle-title">One change with Deploybot</title>
		<desc id="cycle-desc"
			>A cycle of five stages. Ask: any MCP client asks for a change. Plan: Deploybot plans it, from your catalog
			only. Confirm: nothing changes until you say yes. Deploy: it runs on your hosts. Check: the deploy waits
			for health checks, and an unhealthy deploy rolls back. In the centre: Deploybot acts as you, and the AI
			never gets the keys.</desc
		>
		{#each segments as s (s.title)}
			<path class={`seg ${s.hue}`} d={s.d} stroke-width="1.5" />
			<text class="num" x={s.lx} y={s.ly - 16} text-anchor="middle" font-size="10" font-weight="600">{s.n}</text>
			<text class="ink" x={s.lx} y={s.ly + 2} text-anchor="middle" font-size="16" font-weight="600">{s.title}</text>
			<text class="muted" x={s.lx} y={s.ly + 18} text-anchor="middle" font-size="10.5">{s.note}</text>
		{/each}
		<circle class="hub" cx={C} cy={C} r={R_IN - 10} stroke-width="1.5" />
		<text class="ink" x={C} y={C - 14} text-anchor="middle" font-size="15" font-weight="600">Acts as you.</text>
		<text class="ink" x={C} y={C + 6} text-anchor="middle" font-size="15" font-weight="600">No keys for the AI.</text>
		<text class="back" x={C} y={C + 32} text-anchor="middle" font-size="11" font-weight="600">Unhealthy?</text>
		<text class="back" x={C} y={C + 47} text-anchor="middle" font-size="11" font-weight="600">Rolled back.</text>
	</svg>
	<figcaption class="text-muted-foreground mt-2 text-center text-sm">
		Every change your AI agent makes goes round this loop.
	</figcaption>
</figure>

<style>
	svg {
		font-family: inherit;
	}
	.seg {
		fill-opacity: 0.16;
		stroke-opacity: 0.9;
	}
	.stage-ask {
		fill: var(--chart-2);
		stroke: var(--chart-2);
	}
	.stage-plan {
		fill: var(--chart-1);
		stroke: var(--chart-1);
	}
	.stage-confirm {
		fill: var(--chart-3);
		stroke: var(--chart-3);
	}
	.stage-deploy {
		fill: var(--primary);
		stroke: var(--primary);
	}
	.stage-check {
		fill: var(--status-up);
		stroke: var(--status-up);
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
</style>
