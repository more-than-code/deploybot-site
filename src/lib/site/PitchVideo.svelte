<script lang="ts">
	// The pitch video in the hero: 65 seconds, with sound, so it plays only when the visitor presses play. CSS only,
	// like the rest of the site. The cover picture and our play button lie over the waiting video, so every browser
	// shows the same thing (Safari greys a waiting video and draws its own button on it); a click goes through to the
	// video, and the cover goes away once it plays. How it works and how to change the film: docs/site.md, "The hero's video".
</script>

<div class="mt-2 min-w-0 lg:col-span-2">
	<div data-hero-picture class="player bg-card relative isolate overflow-hidden rounded-xl border">
		<!-- Every line the voice speaks is also on screen, and the text below repeats it, so there is no caption track. -->
		<!-- preload="metadata": with "none", Chrome ignores a click on the picture and its play button. -->
		<!-- svelte-ignore a11y_media_has_caption -->
		<video
			class="absolute inset-0 size-full"
			controls
			playsinline
			preload="metadata"
			width="1920"
			height="1080"
			poster="/video/pitch-2-cover.webp"
			aria-label="Why let AI deploy with Deploybot, in about a minute"
			aria-describedby="video-text"
		>
			<source src="/video/pitch-2.mp4" type="video/mp4" />
		</video>
		<div class="cover" aria-hidden="true">
			<span class="play"><svg viewBox="0 0 100 100"><path d="M22 8v84l70-42z" /></svg><span>Watch<span class="max-sm:hidden">{' the video'}</span></span><span class="length">1:05</span></span>
		</div>
	</div>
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
		color-scheme: light; /* the film is light in both themes, and so are the player's controls */
	}
	.cover {
		display: none;
	}
	/* The endless delay keeps the cover away when the video is paused later. */
	@supports selector(:has(video:playing)) {
		.cover {
			display: block;
			position: absolute;
			inset: 0;
			z-index: 1;
			background: url('/video/pitch-2-cover.webp') center / cover;
			pointer-events: none;
			transition: visibility 0s 1000000s;
		}
		/* The bottom strip takes the clicks meant for controls nobody can see yet. */
		.cover::after {
			content: '';
			position: absolute;
			inset: auto 0 0;
			height: min(20%, 4rem);
			pointer-events: auto;
		}
		.player:has(video:playing) .cover {
			visibility: hidden;
			transition: none;
		}
		/* A keyboard user sees the video's own controls, and where the focus is. */
		.player:has(video:focus-visible) .cover {
			z-index: -1;
		}
	}
	/* Chrome and Edge, known by -webkit-app-region: on a touch screen a tap on the video doesn't play it, so there the
	   poster, the same picture, shows with the browser's own play button. */
	@supports (-webkit-app-region: none) {
		@media (any-pointer: coarse) {
			.cover {
				z-index: -1;
			}
		}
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
		background: var(--primary);
		color: var(--primary-foreground);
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
