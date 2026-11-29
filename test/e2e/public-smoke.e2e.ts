import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { e2eConfig, eventPath, expectPath, homeEventPath } from './support/e2eConfig';
import { signInWithPassword } from './support/auth';

test.describe('public deployment smoke', () => {
	test.beforeEach(async ({ page }) => {
		if (e2eConfig.requiresAuthForPublicPages) {
			await signInWithPassword(page, homeEventPath());
		}
	});

	test('root redirects to the Berlin community page', async ({ page }) => {
		await page.goto('/?utm_source=smoke');

		await expect(page).toHaveURL(/\/events\/germany\/berlin\?utm_source=smoke$/);
		await expect(page.getByRole('heading', { name: 'The Feast Light Spandau' })).toBeVisible();
		await expect(page).toHaveTitle('The Feast Light Spandau | Catholic Community in Berlin');
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
			'href',
			'https://grandfeast.eu/events/germany/berlin'
		);
		const organization = JSON.parse(
			(await page.locator('script[type="application/ld+json"]').textContent()) ?? ''
		);
		expect(organization).toMatchObject({
			name: 'The Feast Light Spandau',
			parentOrganization: {
				name: 'The Feast',
				parentOrganization: { name: 'Light of Jesus Family', founder: { name: 'Bo Sanchez' } }
			}
		});
		await expect(
			page.getByText(/international, English-speaking Catholic community in Berlin/)
		).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Mabuhay and welcome!' })).toBeVisible();
		await expect(page.getByText(/every third Sunday of the month/i)).toBeVisible();
		await expect(
			page
				.locator('.page-grid > section')
				.first()
				.getByRole('heading', { name: /gathering calendar/i })
		).toBeVisible();
		await expect(page.locator('time[datetime^="2027-"]')).toHaveCount(12);
		await expect(page.getByText('Bayernallee 28')).toBeVisible();
		await expect(page.getByRole('heading', { name: 'The Feast in Berlin, Germany' })).toBeVisible();
		await expect(page.getByText(/Filipino community in Germany/)).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Sunday Mass' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Visit the parish website' })).toHaveAttribute(
			'href',
			'https://www.heiliggeist-berlin.de/'
		);
		await expect(page.getByRole('link', { name: 'Get directions on Google Maps' })).toBeVisible();
		const socials = page
			.locator('main footer')
			.getByRole('navigation', { name: 'Feast Light Spandau social links' });
		await expect(socials.getByRole('link', { name: 'Follow us on Facebook' })).toHaveAttribute(
			'href',
			'https://www.facebook.com/people/Feast-Light-Spandau/61591730777456/'
		);
		await expect(socials.getByRole('link', { name: 'Message us on Messenger' })).toHaveAttribute(
			'href',
			'https://m.me/61591730777456'
		);
		const prayer = page.getByRole('region', { name: 'Need a prayer?' });
		await expect(prayer).toBeVisible();
		await expect(prayer.getByRole('link', { name: 'Send a prayer request' })).toHaveAttribute(
			'href',
			'https://m.me/61591730777456'
		);
		await expect(page.getByRole('link', { name: 'feast.ph' })).toHaveAttribute(
			'href',
			'https://feast.ph/'
		);
	});

	test('events index lists registered public events', async ({ page }) => {
		await page.goto('/events');

		await expect(page.getByRole('heading', { name: 'Grand Feast Europe Events' })).toBeVisible();
		await expect(page.getByRole('link', { name: /The Feast Light Spandau/ })).toHaveAttribute(
			'href',
			'/events/germany/berlin'
		);
		await expect(page.locator('a[href="/events/gfeu2025"]')).toHaveCount(0);

		const archivedEvent = page.locator('.events-index-entry-disabled').filter({
			hasText: 'Called To More'
		});
		await expect(archivedEvent).toBeVisible();
		await expect(archivedEvent.getByText('Archived')).toBeVisible();
		await expect(archivedEvent.getByRole('button', { name: 'View event' })).toBeDisabled();
	});

	test('the sitemap lists the Berlin community and public event pages', async ({ page }) => {
		const sitemap = await page.request.get('/sitemap.xml');
		expect(sitemap.ok()).toBe(true);
		expect(sitemap.headers()['content-type']).toContain('application/xml');
		const xml = await sitemap.text();
		for (const path of [
			'/events/germany/berlin',
			'/events',
			'/events/gfeu2026',
			'/events/jewels2026',
			'/events/gfeu2025'
		]) {
			expect(xml).toContain('<loc>https://grandfeast.eu' + path + '</loc>');
		}

		const robots = await page.request.get('/robots.txt');
		expect(robots.ok()).toBe(true);
		expect(await robots.text()).toContain('Sitemap: https://grandfeast.eu/sitemap.xml');
	});

	test('active public event page loads', async ({ page }) => {
		await page.goto(homeEventPath());

		await expect(page).toHaveURL(expectPath(homeEventPath()));
		await expect(page.locator('meta[name="description"]')).toHaveCount(1);
		await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
		await expectHomeEventContent(page);
	});

	test('booking page loads ticket options', async ({ page }) => {
		await page.goto(eventPath('/newbooking'));

		const bookingHeading = page.getByRole('heading', { name: 'Reserve Your Seat' });
		const soldOutHeading = page.getByRole('heading', { name: 'Sold Out' });

		await expect(bookingHeading.or(soldOutHeading)).toBeVisible();
		if (await bookingHeading.isVisible()) {
			await expect(page.getByTestId('ticket-option-STANDARD')).toBeVisible();
		} else {
			await expect(page).toHaveURL(expectPath(eventPath('/newbooking/soldout')));
		}
	});

	test('shop page loads merchandise surface', async ({ page }) => {
		await page.goto(eventPath('/shop'));

		await expect(page.getByRole('heading', { name: 'Event Merchandise' })).toBeVisible();
	});

	for (const [pathname, heading] of [
		['/privacy', 'Privacy Policy'],
		['/conditions', 'Terms and Conditions'],
		['/faq', 'Frequently Asked Questions']
	] as const) {
		test(`${pathname} page loads`, async ({ page }) => {
			await page.goto(eventPath(pathname));

			await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
			await expect(page.locator('meta[name="description"]')).toHaveCount(1);
			await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
				'href',
				'https://grandfeast.eu' + eventPath(pathname)
			);
		});
	}

	test('unregistered public event id fails clearly', async ({ page }) => {
		const response = await page.goto('/events/__e2e_unregistered__');

		expect(response?.status()).toBe(404);
		await expect(page.getByText('Page unavailable')).toBeVisible();
		await expect(
			page.getByRole('heading', { name: /event not found|public event page not found/i })
		).toBeVisible();
	});
});

async function expectHomeEventContent(page: Page) {
	if (e2eConfig.homeEventId === 'jewels2026') {
		await expect(page.getByText(/JEWELS CONFERENCE 2026/i).first()).toBeVisible();
		await expect(page.getByText(/Malta/i).first()).toBeVisible();
		return;
	}

	await expect(page.getByText(/Grand Feast Europe 2026/i).first()).toBeVisible();
	await expect(page.getByText(/Dublin/i).first()).toBeVisible();
}

test('admin routes redirect unauthenticated users to sign in', async ({ page }) => {
	await page.goto(`/admin/events/${encodeURIComponent(e2eConfig.eventId)}`);

	await expect(page).toHaveURL(/\/signin\?redirectTo=%2Fadmin%2Fevents%2F/);
});
