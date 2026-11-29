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
		<div class="inner">
			<p class="location">{berlinCommunity.location}</p>
			<h1>{berlinCommunity.name}</h1>
			<div class="welcome">
				<h2>Mabuhay and welcome!</h2>
				<p>
					We’re {berlinCommunity.identity}. Whether you’ve just arrived in the city, grew up here,
					or know The Feast from the Philippines, you’re welcome to pray, worship, and share a meal
					with us. People of every nationality are welcome, and you can come on your own or with
					family and friends.
				</p>
			</div>
			<p class="meeting">
				Every third Sunday of the month at <time datetime="13:00">1:00 PM</time> Berlin time.
			</p>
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
			<a class="directions" href={directionsUrl}>Get directions on Google Maps</a>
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
		--berlin-red: #a1242e;
		min-height: 100vh;
		background: #faf7f2;
		color: #251916;
	}

	.inner {
		width: min(100% - clamp(2rem, 9vw, 8rem), 68rem);
		margin-inline: auto;
	}

	.intro {
		padding-block: clamp(2.75rem, 6vw, 4.75rem);
		color: #fffaf4;
		background:
			radial-gradient(ellipse at 87% 16%, #c6383e 0, transparent 58%),
			linear-gradient(125deg, #741826, var(--berlin-red));
	}

	.location {
		margin: 0 0 1.25rem;
		font-size: 0.78rem;
		font-weight: 800;
		letter-spacing: 0.13em;
		text-transform: uppercase;
	}

	h1 {
		max-width: 16ch;
		margin: 0;
		text-wrap: balance;
		font-size: clamp(2.55rem, 7.6vw, 6rem);
		font-weight: 800;
		letter-spacing: -0.06em;
		line-height: 1.01;
	}

	.welcome {
		max-width: 43rem;
		margin-top: 1.6rem;
		font-size: clamp(1rem, 1.7vw, 1.15rem);
		line-height: 1.65;
	}

	.welcome h2 {
		font-size: clamp(1.35rem, 2.8vw, 2rem);
		letter-spacing: -0.025em;
	}

	.welcome p {
		margin: 0.65rem 0 0;
	}

	.meeting {
		width: fit-content;
		margin: 1.6rem 0 0;
		padding: 0.8rem 1rem;
		border: 1px solid #fffaf45c;
		border-radius: 0.5rem;
		font-weight: 700;
		line-height: 1.45;
	}

	.venue {
		padding-block: clamp(2.75rem, 6vw, 4rem);
		border-top: 1px solid #ead9d2;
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
		color: #604c47;
		font-style: normal;
		line-height: 1.65;
	}

	address strong {
		color: #251916;
	}

	.directions {
		display: inline-block;
		padding: 0.75rem 1rem;
		border-radius: 0.5rem;
		background: var(--berlin-red);
		color: white;
		font-size: 0.9rem;
		font-weight: 700;
	}

	.directions:hover {
		background: #741826;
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
		border: 1px solid #ead9d2;
		border-radius: 0.5rem;
		background: #fffdf9;
	}

	.venue-media img {
		height: auto;
		object-fit: cover;
	}

	figcaption {
		margin-top: 0.45rem;
		color: #604c47;
		font-size: 0.78rem;
	}

	.sunday-mass {
		margin-top: 1.75rem;
		padding: clamp(1rem, 3vw, 1.5rem);
		border: 1px solid #ead9d2;
		border-radius: 0.5rem;
		background: #fffdf9;
		line-height: 1.6;
	}

	.sunday-mass h3 {
		margin: 0;
		font-size: 1.15rem;
		font-weight: 800;
	}

	.sunday-mass p {
		margin: 0.5rem 0;
		color: #604c47;
	}

	.calendar {
		padding-block: clamp(2.5rem, 5vw, 3.75rem);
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
		border: 1px solid #ead9d2;
		border-radius: 0.5rem;
		background: #fffdf9;
		color: #7d202a;
		font-weight: 700;
	}

	.affiliation {
		padding-block: 1.5rem 2.5rem;
		border-top: 1px solid #ead9d2;
		color: #604c47;
		line-height: 1.6;
	}

	.affiliation p {
		margin: 0 0 0.45rem;
	}

	.affiliation a,
	.sunday-mass a {
		color: #7d202a;
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 0.2em;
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
