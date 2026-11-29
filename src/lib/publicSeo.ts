import { berlinCommunity } from '$lib/berlinCommunity';
import { publicRoutes } from '$lib/navigation/adminRoutes';

export const publicSiteOrigin = 'https://grandfeast.eu';

type PublicPageSeo = {
	title: string;
	description: string;
	image?: { path: string; alt: string; width: number; height: number };
};

const berlinTitle = 'The Feast Light Spandau | Catholic Community in Berlin';
const berlinDescription =
	'Join The Feast Light Spandau, an international, English-speaking Catholic community with Filipino roots in Berlin, Germany. We gather every third Sunday.';

export const publicPageSeo: Record<string, PublicPageSeo> = {
	[berlinCommunity.path]: {
		title: berlinTitle,
		description: berlinDescription,
		image: {
			path: berlinCommunity.venue.photoPath,
			alt: berlinCommunity.venue.photoAlt,
			width: 1280,
			height: 1036
		}
	},
	'/events': {
		title: 'Catholic Communities & Events in Europe | Grand Feast Europe',
		description:
			'Find The Feast Light Spandau in Berlin and explore Grand Feast Europe gatherings and past events across Europe and the UK.'
	},
	[publicRoutes('gfeu2026').home]: {
		title: 'Together 2026 in Dublin | Grand Feast Europe',
		description:
			'Explore Grand Feast Europe 2026 in Dublin, Ireland, with the Together event programme, venue information and a message from Feast Ireland.'
	},
	[publicRoutes('jewels2026').home]: {
		title: 'JEWELS Conference 2026 in Malta | Becoming',
		description:
			'Explore Becoming, the 2026 JEWELS Europe and UK conference in Malta, including its speakers, programme and venue.',
		image: {
			path: '/events/jewels2026/social-preview.jpg?v=20260628',
			alt: 'JEWELS Conference 2026 Becoming event artwork',
			width: 1280,
			height: 640
		}
	},
	[publicRoutes('gfeu2025').home]: {
		title: 'Called To More 2025 in Oslo | Grand Feast Europe',
		description:
			'Revisit Called To More, the 2025 Grand Feast Europe gathering in Oslo, Norway, with the event programme and a message from Feast Oslo.'
	}
};

const berlinUrl = publicSiteOrigin + berlinCommunity.path;
const berlinOrganization = {
	'@context': 'https://schema.org',
	'@type': 'Organization',
	'@id': berlinUrl + '#community',
	name: berlinCommunity.name,
	alternateName: 'Feast Light Spandau',
	url: berlinUrl,
	description: berlinDescription,
	logo: publicSiteOrigin + berlinCommunity.logoPath,
	sameAs: [berlinCommunity.facebookUrl],
	parentOrganization: {
		'@type': 'Organization',
		name: 'The Feast',
		url: 'https://feast.ph/',
		parentOrganization: {
			'@type': 'Organization',
			name: 'Light of Jesus Family',
			founder: { '@type': 'Person', name: 'Bo Sanchez' }
		}
	},
	location: {
		'@type': 'Place',
		name: berlinCommunity.venue.name,
		address: {
			'@type': 'PostalAddress',
			streetAddress: berlinCommunity.venue.street,
			postalCode: berlinCommunity.venue.postalCode,
			addressLocality: 'Berlin',
			addressCountry: 'DE'
		}
	}
};

export const berlinOrganizationJsonLd =
	'<script type="application/ld+json">' +
	JSON.stringify(berlinOrganization).replace(/</g, '\\u003c') +
	'</script>';
