<script lang="ts">
	import { berlinCommunity } from '$lib/berlinCommunity';

	const description =
		berlinCommunity.name + ' is ' + berlinCommunity.identity + '. See our gathering calendar.';
	const { calendarYear, venue } = berlinCommunity;
	const formatDate = new Intl.DateTimeFormat('en-GB', {
		day: 'numeric',
		month: 'long',
		timeZone: 'UTC'
	});
	const gatheringDates = Array.from({ length: 12 }, (_, month) => {
		const firstDay = new Date(Date.UTC(calendarYear, month, 1));
		const daysUntilFirstSunday = (7 - firstDay.getUTCDay()) % 7;
		return new Date(Date.UTC(calendarYear, month, 15 + daysUntilFirstSunday));
	});
	const mapLocation = encodeURIComponent(
		'Heilig-Geist-Kirche, ' + venue.street + ', ' + venue.city
	);
	const mapEmbedUrl = 'https://www.google.com/maps?q=' + mapLocation + '&z=16&output=embed';
	const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + mapLocation;
</script>

<svelte:head>
	<meta name="description" content={description} />
	<link rel="canonical" href={'https://grandfeast.eu' + berlinCommunity.path} />
</svelte:head>

<main class="berlin-page">
	<header class="intro">
		<div class="inner intro-layout">
			<div class="intro-title">
				<h1>{berlinCommunity.name}</h1>
				<p class="location">{berlinCommunity.location}</p>
			</div>
			<img
				class="community-logo"
				src="/events/germany/berlin/feast-light-spandau-logo.png"
				alt="The Feast Light Spandau logo"
				width="938"
				height="938"
			/>
			<div class="intro-details">
				<div class="welcome">
					<h2>Mabuhay and welcome!</h2>
					<p>
						We’re {berlinCommunity.identity}. Whether you’ve just arrived in the city, grew up here,
						or know The Feast from the Philippines, you’re welcome to pray, worship, and share a
						meal with us. People of every nationality are welcome, and you can come on your own or
						with family and friends.
					</p>
				</div>
				<p class="meeting">
					Every third Sunday of the month at <time datetime="13:00">1:00 PM</time> Berlin time.
				</p>
			</div>
		</div>
	</header>

	<section class="calendar inner" aria-labelledby="calendar-title">
		<h2 id="calendar-title">{calendarYear} gathering calendar</h2>
		<ol class="months" aria-label={'Gathering dates in ' + calendarYear}>
			{#each gatheringDates as date}
				<li>
					<time datetime={date.toISOString().slice(0, 10)}>{formatDate.format(date)}</time>
				</li>
			{/each}
		</ol>
	</section>

	<section class="venue inner" aria-labelledby="venue-title">
		<div class="venue-header">
			<div>
				<h2 id="venue-title">Where we gather</h2>
				<address>
					<strong>{venue.name}</strong><br />
					{venue.churchName}<br />
					{venue.street}<br />
					{venue.city}
				</address>
			</div>
			<div class="venue-actions">
				<a class="directions" href={directionsUrl}>Get directions on Google Maps</a>
				<a class="messenger" href={berlinCommunity.messengerUrl}>Message us on Messenger</a>
			</div>
		</div>
		<div class="venue-media">
			<figure>
				<img
					src="/events/germany/berlin/heilig-geist-kirche.jpg"
					alt="Entrance to Heilig-Geist-Kirche in Berlin"
					width="1280"
					height="1036"
					loading="lazy"
				/>
				<figcaption>Church entrance photographed by Bodo Kubrak</figcaption>
			</figure>
			<iframe
				src={mapEmbedUrl}
				title="Google Maps showing Heilig-Geist-Kirche at Bayernallee 28, Berlin"
				loading="lazy"
				referrerpolicy="no-referrer"
				allowfullscreen
			></iframe>
		</div>
		<div class="sunday-mass">
			<h3>Sunday Mass</h3>
			<p>
				The parish celebrates Mass every Sunday at <time datetime="15:30">3:30 PM</time> in English,
				German, and Tagalog. Come and meet us in the parish hall after Mass.
			</p>
			<a href="https://www.heiliggeist-berlin.de/">Visit the parish website</a>
		</div>
	</section>

	<footer class="affiliation inner">
		<p>
			{berlinCommunity.name} is part of The Feast, a gathering of the Light of Jesus Family founded by
			Bro. Bo Sanchez.
		</p>
		<a href="https://feast.ph/">feast.ph</a>
	</footer>
</main>

<style>
	.berlin-page {
		--feast-coral: #e95355;
		--feast-coral-light: #fcecec;
		--feast-red-ink: #9d2631;
		--feast-ink: #161616;
		--feast-muted: #47474a;
		--feast-line: #e1e2e4;
		--feast-surface: #fff;
		--feast-panel: #f4f4f5;
		--panel-inset: clamp(1rem, 3.5vw, 3rem);

		min-height: 100vh;
		background: var(--feast-panel);
		color: var(--feast-ink);
		font-family: system-ui, sans-serif;
	}

	.inner {
		width: min(100% - clamp(2rem, 9vw, 8rem), 68rem);
		margin-inline: auto;
	}

	.intro {
		padding-block: clamp(0.85rem, 2.4vw, 1.75rem);
	}

	.intro-layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) clamp(11rem, 23vw, 17rem);
		grid-template-areas: 'title logo' 'details logo';
		align-items: center;
		gap: 1.2rem clamp(1rem, 4vw, 3rem);
		padding: var(--panel-inset);
		border-radius: 1rem;
		background: var(--feast-surface);
	}

	.intro-title {
		grid-area: title;
	}

	.community-logo {
		grid-area: logo;
		display: block;
		width: 100%;
		height: auto;
		background: var(--feast-surface);
	}

	.intro-details {
		grid-area: details;
	}

	.location {
		margin: 0.65rem 0 0;
		color: var(--feast-muted);
		font-size: 0.95rem;
		font-weight: 650;
	}

	h1 {
		max-width: 16ch;
		margin: 0;
		text-wrap: balance;
		font-size: clamp(2.55rem, 6.4vw, 5.35rem);
		font-weight: 800;
		letter-spacing: -0.06em;
		line-height: 1.01;
	}

	.welcome {
		max-width: 43rem;
		font-size: clamp(1rem, 1.7vw, 1.15rem);
		line-height: 1.65;
	}

	.welcome h2 {
		font-size: clamp(1.35rem, 2.8vw, 2rem);
		letter-spacing: -0.025em;
	}

	.welcome p {
		margin: 0.65rem 0 0;
		color: var(--feast-muted);
	}

	.meeting {
		width: fit-content;
		margin: 1.25rem 0 0;
		padding: 0.75rem 0.95rem;
		border-radius: 0.5rem;
		background: var(--feast-coral-light);
		color: var(--feast-red-ink);
		font-weight: 700;
		line-height: 1.45;
	}

	.venue {
		margin-block: clamp(0.85rem, 2.4vw, 1.75rem);
		padding: var(--panel-inset);
		border-radius: 1rem;
		background: var(--feast-surface);
	}

	.venue-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem 2rem;
		margin-bottom: 1.5rem;
	}

	address {
		margin-top: 0.85rem;
		color: var(--feast-muted);
		font-style: normal;
		line-height: 1.65;
	}

	address strong {
		color: var(--feast-ink);
	}

	.venue-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	.venue-actions a {
		padding: 0.75rem 1rem;
		border: 1px solid transparent;
		border-radius: 0.5rem;
		color: var(--feast-ink);
		font-size: 0.9rem;
		font-weight: 700;
		text-align: center;
	}

	.directions {
		background: var(--feast-coral);
	}

	.directions:hover {
		background: #f37576;
	}

	.messenger {
		border-color: var(--feast-line);
		background: var(--feast-panel);
	}

	.messenger:hover {
		background: var(--feast-line);
	}

	.venue-media {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	figure {
		margin: 0;
	}

	.venue-media img,
	.venue-media iframe {
		display: block;
		width: 100%;
		min-height: 13rem;
		aspect-ratio: 1280 / 1036;
		border: 1px solid var(--feast-line);
		border-radius: 0.5rem;
		background: var(--feast-surface);
	}

	.venue-media img {
		height: auto;
		object-fit: cover;
	}

	figcaption {
		margin-top: 0.45rem;
		color: var(--feast-muted);
		font-size: 0.78rem;
	}

	.sunday-mass {
		margin-top: 1.75rem;
		padding: clamp(1rem, 3vw, 1.5rem);
		border: 1px solid var(--feast-line);
		border-radius: 0.5rem;
		background: var(--feast-surface);
		line-height: 1.6;
	}

	.sunday-mass h3 {
		margin: 0;
		font-size: 1.15rem;
		font-weight: 800;
	}

	.sunday-mass p {
		margin: 0.5rem 0;
		color: var(--feast-muted);
	}

	.calendar {
		padding: var(--panel-inset);
		border-radius: 1rem;
		background: var(--feast-coral-light);
	}

	.calendar h2 {
		padding-inline-start: 0.8rem;
		border-inline-start: 0.3rem solid var(--feast-coral);
	}

	h2 {
		margin: 0;
		font-size: clamp(1.6rem, 4vw, 2.75rem);
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1.16;
	}

	.months {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.75rem;
		margin: 1.4rem 0 0;
		padding: 0;
		list-style: none;
	}

	.months li {
		padding: 1rem;
		border: 1px solid var(--feast-line);
		border-radius: 0.5rem;
		background: var(--feast-surface);
		color: var(--feast-red-ink);
		font-weight: 700;
	}

	.affiliation {
		padding-block: 1.5rem 2.5rem;
		border-top: 1px solid var(--feast-line);
		color: var(--feast-muted);
		line-height: 1.6;
	}

	.affiliation p {
		margin: 0 0 0.45rem;
	}

	.affiliation a,
	.sunday-mass a {
		color: var(--feast-red-ink);
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	@media (max-width: 48rem) {
		.intro-layout {
			grid-template-columns: minmax(0, 1fr) clamp(4.5rem, 23vw, 7rem);
			grid-template-areas: 'title logo' 'details details';
			gap: 1.15rem 0.75rem;
		}

		h1 {
			font-size: clamp(1.65rem, 7vw, 3.35rem);
		}
	}

	@media (max-width: 40rem) {
		.venue-media {
			grid-template-columns: minmax(0, 1fr);
		}

		.months {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
