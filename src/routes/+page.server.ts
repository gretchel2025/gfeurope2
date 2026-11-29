import { berlinCommunity } from '$lib/berlinCommunity';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	throw redirect(307, berlinCommunity.path + url.search);
};
