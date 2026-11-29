import { publicSiteOrigin } from '$lib/publicSeo';
import { text } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () =>
	text(
		[
			'User-agent: *',
			'Disallow: /admin',
			'Disallow: /api/',
			'Sitemap: ' + publicSiteOrigin + '/sitemap.xml',
			''
		].join('\n')
	);
