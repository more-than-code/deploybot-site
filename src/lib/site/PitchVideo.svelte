<script lang="ts">
	// The pitch video in the hero: 60 seconds, with sound, so it plays only when the visitor asks. HTML and CSS only, like
	// the rest of the site. The whole cover is the <summary> of a <details>, so a click, a tap, Enter and Space all work
	// alike in every browser. Opening it shows a lazy frame, which loads only then: static/video/player/index.html, whose video
	// plays at once, with the browser's own controls. How it works and how to change the film: docs/site.md, "The hero's video".
</script>

<div class="mt-2 min-w-0 lg:col-span-2">
	<!-- Every line the voice speaks is also on screen, and the text below repeats it, so there is no caption track. -->
	<details data-hero-picture class="player bg-card relative isolate overflow-hidden rounded-xl border">
		<summary class="cover focus-visible:outline-ring focus-visible:outline-3 focus-visible:-outline-offset-4">
			<span class="play"
				><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M22 8v84l70-42z" /></svg><span
					>Watch<span class="max-sm:sr-only">{' the video'}</span></span
				><span class="length">1:00</span></span
			>
		</summary>
		<iframe
			title="Why let AI deploy with Deploybot, in one minute"
			aria-describedby="video-text"
			loading="lazy"
			allow="autoplay; fullscreen; picture-in-picture"
			src="/video/player/"
		></iframe>
	</details>
	<details class="mt-3 max-[641px]:mt-0">
		<summary
			class="text-primary focus-visible:outline-ring cursor-pointer text-sm font-medium max-[641px]:py-3 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
			>Read what the video says</summary
		>
		<p id="video-text" class="text-muted-foreground mt-2 max-w-3xl text-sm">
			Your AI writes the code. So why are you still the one deploying it? You could give it the keys to your server, but
			one key opens everything. You could paste in a password, but then your secret sits in a chat. And when a bad release
			goes out at night, your app is down until you wake up. So you keep doing it by hand. Deploybot gives your agent the
			deploy job, not the keys. You ask, and it ships. When it needs a password, you type it on your phone, and the chat
			never sees it. When a new version fails its health check, the last good one comes back by itself. And each server
			keeps its own list of what may run, which your agent can't change. Let AI run your servers, without the keys. The
			screens in the video are illustrative.
		</p>
	</details>
</div>

<style>
	.player {
		aspect-ratio: 16 / 9;
		color-scheme: light; /* the film is light in both themes */
	}
	/* The cover, also behind the frame while it loads, so nothing flashes. */
	.player,
	.cover {
		background: url('/video/pitch-2-cover.webp') center / cover;
	}
	.cover {
		position: absolute;
		inset: 0;
		cursor: pointer;
		list-style: none;
	}
	.cover::-webkit-details-marker {
		display: none;
	}
	.player[open] .cover {
		display: none;
	}
	iframe {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		border: 0;
	}
	/* Never laid out while the cover shows, so the lazy frame can't load, and can't play, before the visitor asks. */
	.player:not([open]) iframe {
		display: none;
	}
	/* Under the headline of the cover picture, so it is on the first screen and covers nothing. */
	.play {
		position: absolute;
		top: 52%;
		left: 5.8%;
		display: flex;
		align-items: center;
		gap: 0.6em;
		border-radius: 999px;
		padding: 0.7em 1.2em;
		/* The film is light, so the button takes the look's accent, not its off-white. */
		background: var(--signal);
		color: var(--signal-ink);
		font-size: clamp(0.75rem, 1.9vw, 1.125rem);
		font-weight: 600;
		line-height: 1.3;
		white-space: nowrap;
	}
	.length {
		font-variant-numeric: tabular-nums;
		font-weight: 400;
	}
	svg {
		width: 0.9em;
		fill: currentColor;
	}
</style>
