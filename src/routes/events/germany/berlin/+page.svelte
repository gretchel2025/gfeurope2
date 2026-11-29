<script lang="ts">
	import { berlinCommunity } from '$lib/berlinCommunity';
	import { berlinOrganizationJsonLd } from '$lib/publicSeo';

	const { calendarYear, venue } = berlinCommunity;
	const messengerIcon = '/events/germany/berlin/messenger.svg';
	const monthName = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' });
	const fullDate = new Intl.DateTimeFormat('en-GB', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	});
	const gatheringDates = Array.from({ length: 12 }, (_, month) => {
		const firstDay = new Date(Date.UTC(calendarYear, month, 1));
		const daysUntilFirstSunday = (7 - firstDay.getUTCDay()) % 7;
		return new Date(Date.UTC(calendarYear, month, 15 + daysUntilFirstSunday));
	});
	const addressCity = venue.postalCode + ' ' + berlinCommunity.location;
	const mapLocation = encodeURIComponent(
		'Heilig-Geist-Kirche, ' + venue.street + ', ' + addressCity
	);
	const mapEmbedUrl = 'https://www.google.com/maps?q=' + mapLocation + '&z=16&output=embed';
	const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + mapLocation;
</script>

<svelte:head>
	{@html berlinOrganizationJsonLd}
</svelte:head>

<main class="berlin-page">
	<div class="page-grid">
		<header class="intro">
			<div class="intro-heading">
				<h1>{berlinCommunity.name}</h1>
				<img
					class="community-logo"
					src={berlinCommunity.logoPath}
					alt="The Feast Light Spandau logo"
					width="938"
					height="938"
				/>
				<p class="location">{berlinCommunity.location}</p>
			</div>

			<div class="welcome">
				<h2>Mabuhay and welcome!</h2>
				<p>
					We’re {berlinCommunity.identity} with Filipino roots. Whether you’ve just moved here or Berlin
					already feels like home, come for prayer, worship, and a shared meal. Come solo or bring someone
					along.
				</p>
			</div>

			<div class="intro-actions">
				<a class="button button-primary" href="#calendar">
					See the {calendarYear} dates <span aria-hidden="true">↓</span>
				</a>
				<p class="meeting">
					Every third Sunday of the month<br />
					<strong><time datetime="13:00">1:00 PM</time> Berlin time</strong>
				</p>
			</div>
		</header>

		<section class="calendar" id="calendar" aria-labelledby="calendar-title">
			<h2 id="calendar-title">{calendarYear} gathering calendar</h2>
			<ol class="months" aria-label={'Gathering dates in ' + calendarYear}>
				{#each gatheringDates as date}
					<li>
						<time datetime={date.toISOString().slice(0, 10)} aria-label={fullDate.format(date)}>
							<span class="month-day">{date.getUTCDate()}</span>
							<span class="month-name">{monthName.format(date)}</span>
						</time>
					</li>
				{/each}
			</ol>
		</section>

		<figure class="venue-photo">
			<img src={venue.photoPath} alt={venue.photoAlt} width="1280" height="1036" loading="lazy" />
			<figcaption>
				<strong>Heilig-Geist-Kirche in Berlin-Westend</strong>
				<span>Church entrance photographed by Bodo Kubrak</span>
			</figcaption>
		</figure>

		<section class="venue" aria-labelledby="venue-title">
			<div class="venue-info">
				<h2 id="venue-title">Come meet us in Berlin</h2>
				<address>
					<strong>{venue.name}</strong><br />
					{venue.churchName}<br />
					{venue.street}<br />
					{addressCity}
				</address>
				<a class="button button-primary venue-directions" href={directionsUrl}>
					Get directions on Google Maps
				</a>

				<div class="sunday-mass">
					<h3>Sunday Mass</h3>
					<p>
						The parish celebrates Mass every Sunday at <time datetime="15:30">3:30 PM</time> in English,
						German, and Tagalog. Come say hi in the parish hall after Mass.
					</p>
					<a class="button button-secondary" href="https://www.heiliggeist-berlin.de/">
						Visit the parish website <span aria-hidden="true">↗</span>
					</a>
				</div>
			</div>
			<iframe
				src={mapEmbedUrl}
				title="Google Maps showing Heilig-Geist-Kirche at Bayernallee 28, Berlin"
				loading="lazy"
				referrerpolicy="no-referrer"
				allowfullscreen
			></iframe>
		</section>

		<section class="prayer" aria-labelledby="prayer-title">
			<div>
				<h2 id="prayer-title">Need a prayer?</h2>
				<p>
					Life can feel like a lot sometimes. If something’s weighing on you, we’d love to pray with
					you. Share as much or as little as you feel comfortable with.
				</p>
			</div>
			<a class="button button-secondary" href={berlinCommunity.messengerUrl}>
				<img class="social-icon" src={messengerIcon} alt="" width="18" height="18" />
				Send a prayer request
			</a>
		</section>

		<div class="affiliation">
			<section aria-labelledby="about-feast-title">
				<h2 id="about-feast-title">The Feast in Berlin, Germany</h2>
				<p>
					{berlinCommunity.name} is part of The Feast, a Catholic prayer gathering of the Light of Jesus
					Family, founded in the Philippines by Bro. Bo Sanchez. Join us to meet people in Berlin and
					connect with the wider Filipino community in Germany.
				</p>
				<nav aria-label="More about The Feast">
					<a class="button button-primary" href="https://feast.ph/">
						feast.ph <span aria-hidden="true">↗</span>
					</a>
					<a class="button button-secondary" href="/events">
						Grand Feast Europe events <span aria-hidden="true">→</span>
					</a>
				</nav>
			</section>
			<footer>
				<h2>Stay connected</h2>
				<nav class="social-links" aria-label="Feast Light Spandau social links">
					<a class="button button-secondary" href={berlinCommunity.facebookUrl}>
						<img
							class="social-icon"
							src="/events/germany/berlin/facebook.svg"
							alt=""
							width="18"
							height="18"
						/>
						<span>Follow us on Facebook</span>
					</a>
					<a
						class="button button-secondary"
						href={berlinCommunity.messengerUrl}
						aria-label="Message us on Messenger"
						title="Message us on Messenger"
					>
						<img class="social-icon" src={messengerIcon} alt="" width="18" height="18" />
						<span>Message us</span>
					</a>
				</nav>
			</footer>
		</div>
	</div>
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
		--panel-inset: clamp(1.25rem, 3.75vw, 3.2rem);
		--panel-radius: 1.2rem;
		min-height: 100vh;
		padding-block: clamp(0.8rem, 2.5vw, 2rem);
		background: var(--feast-panel);
		color: var(--feast-ink);
		font-family: system-ui, sans-serif;
	}

	.page-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.18fr) minmax(0, 1fr);
		grid-template-areas:
			'intro photo'
			'calendar calendar'
			'venue venue'
			'prayer prayer'
			'affiliation affiliation';
		gap: clamp(0.75rem, 2vw, 1.25rem);
		width: min(calc(100% - clamp(1.5rem, 6vw, 6rem)), 75rem);
		margin-inline: auto;
	}

	.intro {
		grid-area: intro;
		padding: var(--panel-inset);
		border-radius: var(--panel-radius);
		background: var(--feast-surface);
	}

	.intro-heading {
		display: grid;
		grid-template-columns: minmax(0, 1fr) clamp(4.5rem, 8.25vw, 7.5rem);
		grid-template-areas: 'title logo' 'location .';
		align-items: center;
		gap: 0.55rem clamp(0.65rem, 1.8vw, 1.5rem);
	}

	.community-logo {
		display: block;
		grid-area: logo;
		width: 100%;
		height: auto;
	}

	.social-links .button {
		gap: 0.4rem;
		padding-inline: 0.65rem;
		font-size: 0.82rem;
	}

	.social-icon {
		flex: none;
	}

	h1,
	h2,
	h3,
	p {
		margin: 0;
	}

	h1 {
		grid-area: title;
		max-width: 14ch;
		font-size: clamp(1.9rem, 4.3vw, 4rem);
		font-weight: 850;
		letter-spacing: -0.068em;
		line-height: 0.99;
		text-wrap: balance;
	}

	.location {
		grid-area: location;
		color: var(--feast-red-ink);
		font-size: 0.96rem;
		font-weight: 700;
	}

	h2 {
		font-size: clamp(1.7rem, 3.35vw, 2.85rem);
		font-weight: 825;
		letter-spacing: -0.05em;
		line-height: 1.05;
		text-wrap: balance;
	}

	.welcome {
		max-width: 36rem;
		margin-top: clamp(1.3rem, 3vw, 2.2rem);
	}

	.welcome h2 {
		font-size: clamp(1.25rem, 2vw, 1.75rem);
		letter-spacing: -0.03em;
	}

	.welcome p {
		margin-top: 0.6rem;
		color: var(--feast-muted);
		font-size: clamp(1rem, 1.45vw, 1.13rem);
		line-height: 1.55;
	}

	.intro-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.7rem 1.1rem;
		margin-top: 1.5rem;
	}

	.button {
		display: inline-flex;
		min-height: 2.8rem;
		align-items: center;
		justify-content: center;
		gap: 0.8rem;
		padding: 0.62rem 1rem;
		border: 1px solid transparent;
		border-radius: 0.6rem;
		font-size: 0.9rem;
		font-weight: 750;
		line-height: 1.4;
		text-align: center;
	}

	.button-primary {
		background: var(--feast-coral);
		color: var(--feast-ink);
	}

	.button-primary:hover {
		background: #f37576;
	}

	.button-secondary {
		border-color: var(--feast-line);
		background: var(--feast-panel);
		color: var(--feast-ink);
	}

	.button-secondary:hover {
		background: var(--feast-line);
	}

	a:focus-visible {
		outline: 2px solid var(--feast-red-ink);
		outline-offset: 0.2rem;
	}

	.meeting {
		color: var(--feast-muted);
		font-size: 0.9rem;
		line-height: 1.35;
	}

	.meeting strong {
		color: var(--feast-ink);
	}

	.venue-photo {
		position: relative;
		grid-area: photo;
		min-height: 17rem;
		margin: 0;
		overflow: hidden;
		border-radius: var(--panel-radius);
		background: var(--feast-muted);
	}

	.venue-photo img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 60% 50%;
	}

	.venue-photo figcaption {
		position: absolute;
		inset: auto 0 0;
		display: grid;
		gap: 0.25rem;
		padding: 3rem clamp(1.25rem, 3vw, 2rem) 1.2rem;
		background: linear-gradient(transparent, #161616e8);
		color: white;
	}

	.venue-photo figcaption strong {
		font-size: clamp(1.2rem, 2.25vw, 1.65rem);
		letter-spacing: -0.025em;
	}

	.venue-photo figcaption span {
		font-size: 0.75rem;
	}

	.calendar {
		grid-area: calendar;
		padding: var(--panel-inset);
		scroll-margin-top: 0.8rem;
		border-radius: var(--panel-radius);
		background: radial-gradient(ellipse at top right, #bd3644, var(--feast-red-ink) 71%);
		color: white;
	}

	.months {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: clamp(0.4rem, 1vw, 0.75rem);
		margin: 1.35rem 0 0;
		padding: 0;
		list-style: none;
	}

	.months li {
		border: 1px solid #ffffff50;
		border-radius: 0.6rem;
		background: #ffffff14;
	}

	.months time {
		display: flex;
		align-items: baseline;
		gap: clamp(0.25rem, 0.7vw, 0.6rem);
		padding: clamp(0.55rem, 1.4vw, 0.95rem);
	}

	.month-day {
		font-size: clamp(1.35rem, 2.5vw, 2.1rem);
		font-weight: 800;
		letter-spacing: -0.05em;
		line-height: 1;
		font-variant-numeric: tabular-nums;
	}

	.month-name {
		color: var(--feast-coral-light);
		font-size: clamp(0.7rem, 1.2vw, 0.92rem);
		font-weight: 700;
	}

	.venue,
	.prayer,
	.affiliation {
		padding: var(--panel-inset);
		border-radius: var(--panel-radius);
		background: var(--feast-surface);
	}

	.venue {
		display: grid;
		grid-area: venue;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(1.1rem, 3.5vw, 3rem);
	}

	.venue h2,
	.affiliation h2 {
		text-wrap: wrap;
	}

	address {
		margin-top: 1rem;
		color: var(--feast-muted);
		font-style: normal;
		line-height: 1.55;
	}

	address strong {
		color: var(--feast-ink);
	}

	.venue-directions {
		margin-block: 1rem;
	}

	.venue iframe {
		width: 100%;
		min-height: 20rem;
		height: 100%;
		border: 1px solid var(--feast-line);
		border-radius: 0.8rem;
		background: var(--feast-panel);
	}

	.sunday-mass {
		padding: 1rem;
		border-radius: 0.65rem;
		background: var(--feast-coral-light);
	}

	.sunday-mass h3 {
		font-size: 1.1rem;
		font-weight: 800;
	}

	.sunday-mass p,
	.prayer p,
	.affiliation p {
		margin-top: 0.45rem;
		color: var(--feast-muted);
		line-height: 1.55;
	}

	.sunday-mass .button {
		margin-top: 0.75rem;
	}

	.prayer,
	.affiliation {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem 2rem;
	}

	.prayer {
		grid-area: prayer;
		background: var(--feast-coral-light);
	}

	.prayer a {
		background: var(--feast-surface);
	}

	.affiliation {
		grid-area: affiliation;
		align-items: flex-start;
	}

	.affiliation h2 {
		font-size: clamp(1.35rem, 2.5vw, 1.9rem);
	}

	.prayer p,
	.affiliation p {
		max-width: 62ch;
	}

	.affiliation nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-top: 0.85rem;
	}

	@media (max-width: 52rem) {
		.page-grid {
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas: 'intro' 'calendar' 'photo' 'venue' 'prayer' 'affiliation';
		}

		.venue-photo {
			min-height: clamp(16rem, 54vw, 27rem);
		}

		.venue {
			grid-template-columns: minmax(0, 1fr);
		}

		.venue iframe {
			min-height: 16rem;
		}
	}

	@media (max-width: 36rem) {
		h1 {
			font-size: clamp(1.6rem, 7.25vw, 2.65rem);
		}

		.months {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.months time {
			padding-inline: 0.45rem;
		}
	}
</style>
