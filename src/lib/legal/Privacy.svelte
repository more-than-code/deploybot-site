<script lang="ts">
	import { SUPPORT_EMAIL } from '$lib/site/links';
	import LegalPage from './LegalPage.svelte';
</script>

<LegalPage title="Privacy Policy">
	<p>
		Deploybot (<a href="https://deploybot.dev">deploybot.dev</a>, with the console at
		<a href="https://console.deploybot.dev">console.deploybot.dev</a>) lets you catalog, deploy
		and watch services on hosts you run yourself. Deploybot is run by an individual based in New
		Zealand, who is responsible for your personal information under the New Zealand Privacy Act
		2020. This policy explains what we collect, why, and who processes it. Questions go to
		<a href="mailto:{SUPPORT_EMAIL}">{SUPPORT_EMAIL}</a>.
	</p>

	<h2>What we collect</h2>
	<ul>
		<li>
			<strong>Account details.</strong> When you sign in with Google we receive your name, email address,
			the web address of your profile picture and your Google account ID. When you sign in with GitHub we receive your GitHub account number, login name
			and verified primary email address. GitHub also sends us the other email addresses on your account; we
			use only the verified primary one and do not keep the rest. We do not get your Google or GitHub password.
			When you sign up with an email address we receive that address, the name you give and the password
			you choose, and store only a hash of the password. We also store the language you use in the console, so that our
			emails come in that language. If you add a second email address as another way to sign in, we store it
			too and use it only for signing in, for resetting your password and for the emails about that. You can
			remove it on the Sign-in methods page in the console. Your account's history of changes keeps a record of
			it until the account is deleted.
			If you upload a profile picture, we keep it until you remove it or your account is deleted. Your picture,
			uploaded or from Google, shows beside your name to people in the same organizations and projects. Anyone
			signed in to Deploybot who has the address of a picture you uploaded can open it.
			A picture from Google loads from Google's servers, so Google sees the IP address and browser of the people
			who see it.
		</li>
		<li>
			<strong>Projects and members.</strong> The projects you create or join and who is a member of each.
		</li>
		<li>
			<strong>What your hosts send.</strong> The agents on the hosts you enrol send host metrics, process
			lists and the services they discover.
		</li>
		<li>
			<strong>What you configure.</strong> Catalog entries, env sets, files and registry credentials.
			Secret values are encrypted at rest.
		</li>
		<li>
			<strong>History.</strong> Deploy history and an audit log of actions in your projects. The last log lines of your
			app that we save with a deploy are deleted after 30 days, or sooner when the project deletes its logs sooner. The
			deploy and its result stay.
		</li>
		<li>
			<strong>SQL on your databases.</strong> When you run SQL from the console, or allow your AI agent to,
			it runs on your host. We keep the text and the outcome for 90 days, so please do not write a password
			or key in it. The rows pass through our server. It keeps them encrypted until you or your agent has read
			them, for 10 minutes at most.
		</li>
		<li>
			<strong>SSH sessions.</strong> When you approve an SSH session for your AI agent, we keep who asked, who
			approved, the reason, the times and how it ended. We also keep every command and its output, and only the start and
			the end of a very long output. The commands and output are deleted after 90 days; the rest stays. Secrets saved in
			Deploybot are hidden where it recognizes them, but anything else a command prints is kept as it is.
			When you open a terminal on a host and type in it yourself, we do not keep what you type or see. It passes
			through our server and Cloudflare. We keep who opened it, on which host, for how long, when it opened and ended and why, and how
			much was typed and shown. The host itself can keep your commands, for example in its shell history.
		</li>
		<li>
			<strong>Technical data.</strong> A session cookie that keeps you signed in, a cookie that remembers
			your theme preference, and request logs kept to run and secure the service. On deploybot.dev your browser
			remembers in that tab only whether the assistant is open and how large it is, so that it stays open on the next
			page. That note is not sent to us and goes when you close the tab.
		</li>
		<li>
			<strong>Reports you send us.</strong> When you send a report from Help and feedback, or ask your AI
			agent to send one, we store with your account what you wrote, the console page you were on and the
			console's version. We pass the report on to our issue tracker with your role in Deploybot and the language you
			use, but without your name or email address. We can see who sent a report, so that we can answer you.
			You can add pictures. We pass them on without the place, time and device they may hold and without their
			file names, but with everything they show. We also keep a smaller, encrypted copy of each, so that you can see
			what you sent under My reports. Only you can open it in Deploybot. When you delete the report or your
			account, the copy can no longer be opened, and its file is removed, normally within a day.
		</li>
		<li>
			<strong>Check for robots.</strong> When many people sign up or reset a password on the same day, the
			console may ask you to confirm that you are a person, with Cloudflare Turnstile. Only then does your
			browser load it there. Cloudflare then sees your IP address and details of your browser, and tells us
			whether the check passed. We do not send Cloudflare your name or email address.
		</li>
		<li>
			<strong>Public demo.</strong> demo.deploybot.dev needs no account. Every visit starts with a Cloudflare
			Turnstile check, so your browser loads it on that page and Cloudflare sees your IP address and details
			of your browser. A cookie holds your spot. We keep your IP address in memory, not on
			disk, for about a day, to give each visitor one spot and to limit the number of visits. What you deploy there is our sample app, and it
			is removed when your visit ends.
		</li>
		<li>
			<strong>Chats with our assistant.</strong> What you type in one, and what it looks up to answer you. The section
			"The assistant and AI agents" below says where that goes and how long it is kept.
		</li>
		<li>
			<strong>Dictation.</strong> Where a chat or a report form shows a microphone, you can speak instead of typing. It
			listens only after you press it. Your browser turns what you say into text, and we receive only the text you then
			send, never the sound. Depending on your browser and device, the sound may go to the browser's maker, such as Google
			or Apple, which handles it under its own privacy policy. On an iPhone or iPad the microphone can stay on for up to
			15 seconds after you stop. What you say in the first 3 seconds can still be added to your text; what it hears after
			that is not used.
		</li>
		<li>
			<strong>Site visits.</strong> On deploybot.dev and on the public demo's page we count page views with GoatCounter: the page
			address, the referring site, the browser and screen size, and the country worked out from your
			IP address. GoatCounter sets no cookies. It holds your IP address and browser details in memory
			for less than a day after your last visit, to avoid counting you twice and to limit repeated
			requests. When GoatCounter restarts, it saves some of them to its database for a short time and
			deletes them from there when it starts again. It does not store your IP address with the visit
			counts. With GoatCounter we also count how many visitors start the demo, deploy in it, open its console, write
			to its assistant or go on to create an account, how many open the assistant on deploybot.dev, and how many play the
			video there and how much of it they watch, in steps from 3 seconds to the end. It
			receives only that this happened, with the same details as for a page view, never what you type.
			On deploybot.dev we also use Cloudflare Web Analytics, which measures page views and how fast pages load: the page address,
			the referring site, your country, browser, operating system and type of device. Cloudflare says
			it uses no cookies or browser storage, and does not fingerprint visitors or track them across
			websites.
		</li>
	</ul>
	<p>
		We do not use advertising or tracking cookies, we do not sell your data, and we do not build
		profiles of you for anyone else.
	</p>
	<p>
		Deploybot is not meant for anyone under 16, and we do not knowingly collect personal information
		from them. If you believe someone under 16 has an account, email
		<a href="mailto:{SUPPORT_EMAIL}">{SUPPORT_EMAIL}</a> and we will delete it as described below.
	</p>

	<h2>How we use it</h2>
	<ul>
		<li>To run the service: sign-in, your projects, and the deploys and monitoring you ask for.</li>
		<li>To keep the service secure.</li>
		<li>To find and fix problems.</li>
		<li>To learn what visitors ask our assistant, and to improve its answers and this site.</li>
		<li>
			To see how far people get in setting up Deploybot, so that we can help them and improve the
			product. For this, the person who runs Deploybot can see which steps you have completed, how
			many hosts, services and deploys you have, the names of your organizations and projects, the
			names of the AI agents you connected, the kinds of actions you took and when you were last
			active. This view does not show your secret values, files or logs.
		</li>
	</ul>

	<h2>Emails we send</h2>
	<p>
		We email you to confirm your address, to reset your password and when the ways to sign in to your
		account change. If someone tries to use an address that already has an account, we email that address
		to say so. If you are an owner or admin of an organization, we also email you when one of its
		hosts goes offline or runs low on memory or disk. You can turn those host emails off under Email
		notifications in the console's account menu.
	</p>

	<h2>The assistant and AI agents</h2>
	<p>
		In some places you can chat with our assistant, which is an AI. Each place says so before you write. Your messages, and what the
		assistant looks up to answer them, are sent to Anthropic, whose AI model writes the answers. Using a chat is your choice,
		and everything else works without it. Please do not write passwords, keys or other private details in one.
	</p>
	<ul>
		<li>
			<strong>For visitors</strong>, about Deploybot and in the public demo. We do not ask for your name or email address.
			When the chat has ended, we keep what you and the assistant wrote for 30 days, to learn what visitors ask and to
			improve our answers and this site. The person who runs Deploybot can read it. With it we keep only the day, the page's language,
			which chat it was and whether each question was answered. Nothing says who you are: not your IP address, not the
			cookie that connected your browser to it. A program first takes
			out the passwords, keys, email addresses, phone numbers and similar details it recognises, but it cannot find every
			one. If you don't want a chat kept, press "Don't keep" in the chat before it ends: that is at most 30 minutes after your
			last message, or the end of your demo visit. To have one deleted later, write to us with the day and some words of
			it, since nothing we keep tells us whose it was. Copies in our database backups are deleted within 30 more days.
		</li>
		<li>
			<strong>Our weekly summary of visitors' chats.</strong> Once a week Anthropic's AI model sums up for us what was asked. We keep these summaries for a year and send them to
			ourselves by email. They count questions and are written to name nobody. The emails stay in our mailbox, and deleting
			a chat does not change a summary.
		</li>
		<li>
			<strong>While a visitors' chat runs.</strong> It is in our server's memory until it ends and, if we keep it, for up to about 6 hours more. A cookie connects
			your browser to it. We hold your IP address in memory for about a day to limit how fast requests come in. A Cloudflare
			Turnstile check runs before your first question, or at the start of a demo visit. The demo's assistant also reads the
			status and log of your sample app, and an answer can quote a line of that log, which is then kept with the chat.
		</li>
		<li>
			<strong>In the console</strong>, when you are signed in. The assistant can read what you can see: the status of your
			projects, the names of your hosts, projects and services, recent log lines of a service it looks into, and the titles
			and dates of the reports you sent us. A program
			takes out secrets it recognises before anything is sent or saved, but it cannot find every one. We keep your chats
			for 30 days, and you can delete one sooner. Log lines are not saved, except those the assistant quotes in an answer.
			The assistant can also prepare a change, such as a deploy, for you to confirm. We keep each one and its result with
			the chat, and delete them with it. The history of your projects says that you made the change with the assistant.
			We also record what each answer
			cost, without its text, and keep that for 90 days, even if you delete your account.
		</li>
	</ul>
	<p>
		Anthropic says that it deletes what it receives and writes within 30 days. It keeps it longer where the law requires, and for
		up to two years if its safety systems flag a conversation; the results of those safety checks for up to seven years. Its
		terms do not allow it to train its models on these conversations.
	</p>
	<p>
		If you connect your own AI agent or other MCP client, it acts with your own access, and what it reads or changes is up to
		you and that client.
	</p>

	<h2>Who processes your data</h2>
	<ul>
		<li>
			<strong>Amazon Web Services</strong> provides the server, in Sydney, Australia, that runs Deploybot and stores its
			database, and the storage there for our encrypted database backups.
		</li>
		<li>
			<strong>HostUS</strong> provides the server, in the United States, that runs our issue tracker Defect Drainer and stores
			its database, with the text of the reports you send us. It ran Deploybot too until 30 December 2026, and still holds a
			copy of our database from before that day, until we delete that copy.
		</li>
		<li>
			<strong>Microsoft Azure</strong> provides the server, in New Zealand, that runs the public demo's sample
			apps. When you open your app there, that server receives your IP address.
		</li>
		<li><strong>Google</strong> provides Google sign-in.</li>
		<li><strong>GitHub</strong> provides GitHub sign-in.</li>
		<li>
			<strong>Resend</strong> delivers the emails we send. It receives your email address and what the
			email says. It also delivers our own weekly summaries of what visitors asked.
		</li>
		<li>
			<strong>Defect Drainer</strong>, run by the same person as Deploybot, is our issue tracker. It
			receives the reports you send us, without your name or email address.
		</li>
		<li>
			<strong>Anthropic</strong> provides the AI model behind our assistant. It receives your messages in those chats and
			what the assistant looks up to answer you, and the visitors' chats it sums up for us once a week.
		</li>
		<li><strong>GoatCounter</strong> counts page views on deploybot.dev and the public demo's page, the steps visitors take in the demo, and plays of the video on deploybot.dev.</li>
		<li>
			<strong>Cloudflare</strong> delivers deploybot.dev, the public demo's page and the console, and passes on what your browser, AI agents and hosts
			send to Deploybot. It also measures visits to deploybot.dev
			with Cloudflare Web Analytics. Its Turnstile runs the check for robots in the console, in the demo and before a visitor's first question to the assistant.
			Cloudflare also stores the smaller copies of the pictures in your reports, in its Oceania region. It receives them encrypted, without your name or email address.
			The pictures that we pass on to our issue tracker are stored there too.
		</li>
		<li>
			<strong>Your own hosts</strong> run the agent and receive what you deploy to them, including the
			env sets, files and credentials those deploys need.
		</li>
	</ul>
	<p>
		Your data is stored and processed in Australia, which may be outside your country. There are four
		exceptions: the public demo's sample apps run in New Zealand, the pictures in your reports and our smaller copies of
		them are stored in Cloudflare's Oceania region, and two things are in the United States: the text of your reports in our
		issue tracker, and the copy of our database from before 30 December 2026.
		Google sign-in, GitHub sign-in, Resend, Anthropic, GoatCounter and Cloudflare may process data in other regions.
	</p>

	<h2>How long we keep it</h2>
	<p>
		We keep your data for as long as your account or the project it belongs to exists. To delete
		your account, email us from the address on the account and we will do so within 30 days. Deleted
		data can remain in database backups and server logs for up to 30 more days before it is
		overwritten.
	</p>
	<p>
		You can delete a report you sent in the console, which removes its text there, and its text
		and pictures in our issue tracker. A report you do not delete stays in the issue tracker after your account is gone. It holds
		no name or email address unless you wrote one in it or a picture shows one.
	</p>

	<h2>Your rights</h2>
	<ul>
		<li>You can view and edit your projects and settings in the console.</li>
		<li>
			You can ask for a copy of your personal information, a correction or its deletion by emailing
			<a href="mailto:{SUPPORT_EMAIL}">{SUPPORT_EMAIL}</a>.
		</li>
		<li>
			If you are not happy with how we handle your information, you can complain to the
			<a href="https://www.privacy.org.nz">Office of the Privacy Commissioner</a> in New Zealand.
		</li>
	</ul>

	<h2>Changes</h2>
	<p>If we change this policy, we will post the new version on this page with a new date.</p>

	<h2>Contact</h2>
	<p><a href="mailto:{SUPPORT_EMAIL}">{SUPPORT_EMAIL}</a></p>
</LegalPage>
