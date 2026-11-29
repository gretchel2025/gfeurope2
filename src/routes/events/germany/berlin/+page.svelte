<script lang="ts">
	import { berlinCommunity } from '$lib/berlinCommunity';

	const description =
		'Feast Light Berlin-Spandau is a Filipino Catholic community in Berlin. Find our gathering calendar for prayer, worship, and fellowship in Spandau.';
	const formatMonth = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' });
	const months = Array.from({ length: 12 }, (_, month) =>
		formatMonth.format(new Date(Date.UTC(berlinCommunity.calendarYear, month, 1)))
	);
</script>

<svelte:head>
	<meta name="description" content={description} />
	<link rel="canonical" href={'https://grandfeast.eu' + berlinCommunity.path} />
</svelte:head>

<main class="berlin-page">
	<header class="intro">
		<div class="inner">
			<p class="location">{berlinCommunity.location}</p>
			<h1>Feast Light<br />Berlin-Spandau</h1>
			<p class="welcome">
				<strong>Mabuhay!</strong> We’re a Filipino Catholic community in Berlin. Come together in Spandau
				for prayer, worship, and fellowship.
			</p>
		</div>
	</header>

	<section class="calendar inner" aria-labelledby="calendar-title">
		<h2 id="calendar-title">{berlinCommunity.calendarYear} gathering calendar</h2>
		<p>Gathering dates and venues will be posted here as they’re confirmed.</p>
		<ol class="months" aria-label={'Months in ' + berlinCommunity.calendarYear}>
			{#each months as month}
				<li>{month}</li>
			{/each}
		</ol>
	</section>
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
		padding-block: clamp(4.5rem, 10vw, 8rem);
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
		margin: 0;
		font-size: clamp(2.55rem, 7.6vw, 6rem);
		font-weight: 800;
		letter-spacing: -0.06em;
		line-height: 1.01;
	}

	.welcome {
		max-width: 34rem;
		margin: 1.6rem 0 0;
		font-size: clamp(1rem, 1.7vw, 1.22rem);
		line-height: 1.65;
	}

	.calendar {
		padding-block: clamp(2.75rem, 7vw, 5rem);
	}

	h2 {
		margin: 0;
		font-size: clamp(1.6rem, 4vw, 2.75rem);
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1.16;
	}

	.calendar p {
		margin: 0.8rem 0 1.75rem;
		color: #604c47;
		line-height: 1.6;
	}

	.months {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.75rem;
		margin: 0;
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

	@media (max-width: 40rem) {
		.months {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
