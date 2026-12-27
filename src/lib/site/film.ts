/**
 * The pitch video on the English home page: 60 seconds, with sound (docs/site.md, "The hero's video"). Product Kit's
 * `PitchVideo` shows the cover, and its `playerPage()` (src/routes/video/player/+server.ts) plays the film.
 */
export const FILM = {
	film: '/video/pitch-4.mp4',
	cover: '/video/pitch-2-cover.webp',
	title: 'Why let AI deploy with Deploybot, in one minute',
	length: '1:00',
	/** Every line the voice speaks is also on screen, and these words repeat it, so there is no caption track. */
	words: [
		"Your AI writes the code. So why are you still the one deploying it? You could give it the keys to your server, but one key opens everything. You could paste in a password, but then your secret sits in a chat. And when a bad release goes out at night, your app is down until you wake up. So you keep doing it by hand.",
		"Deploybot gives your agent the deploy job, not the keys. You ask, and it ships. When it needs a password, you type it on your phone, and the chat never sees it. When a new version fails its health check, the last good one comes back by itself. And each server keeps its own list of what may run, which your agent can't change. Let AI run your servers, without the keys.",
		'The screens in the video are illustrative.'
	]
};
