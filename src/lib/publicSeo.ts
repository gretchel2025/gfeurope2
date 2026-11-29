import { berlinCommunity } from '$lib/berlinCommunity';
import { publicRoutes } from '$lib/navigation/adminRoutes';
import { getPublicEventPage } from '$lib/publicEvents';

export const publicSiteOrigin = 'https://grandfeast.eu';

type PublicPageSeo = {
	title: string;
	description: string;
	image?: { path: string; alt: string; width: number; height: number };
};

const berlinTitle = 'The Feast Light Spandau | Catholic Community in Berlin';
const berlinDescription =
	'Meet The Feast Light Spandau, an English-speaking Catholic community with Filipino roots in Berlin, Germany. Join us every third Sunday at 1:00 PM.';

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

const eventDetails = [
	{
		route: 'faq',
		label: 'Attendee FAQ',
		description: 'Find answers about tickets, entry and event details for '
	},
	{ route: 'shop', label: 'Merchandise', description: 'Browse event merchandise for ' },
	{
		route: 'conditions',
		label: 'Terms and Conditions',
		description: 'Read the event and ticket terms for '
	},
	{
		route: 'privacy',
		label: 'Privacy Policy',
		description: 'Read how attendee information is handled for '
	}
] as const;

export function getPublicPageSeo(pathname: string, eventId?: string): PublicPageSeo | undefined {
	const landingPage = publicPageSeo[pathname];
	if (landingPage) return landingPage;

	const event = getPublicEventPage(eventId);
	if (!event) return;

	const routes = publicRoutes(event.eventId);
	const detail = eventDetails.find(({ route }) => routes[route] === pathname);
	if (!detail) return;

	const eventTitle = event.footerTitle.replace(/\s+/g, ' ').trim();
	return {
		title: detail.label + ' | ' + eventTitle,
		description: detail.description + eventTitle + '.'
	};
}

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
