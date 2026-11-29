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
		await expect(
			page.getByText(/international, English-speaking Catholic community in Berlin/)
		).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Mabuhay and welcome!' })).toBeVisible();
		await expect(page.getByText(/every third Sunday of the month/i)).toBeVisible();
		await expect(
			page
				.locator('main > section')
				.first()
				.getByRole('heading', { name: /gathering calendar/i })
		).toBeVisible();
		await expect(page.locator('time[datetime^="2027-"]')).toHaveCount(12);
		await expect(page.getByText('Bayernallee 28')).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Sunday Mass' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Visit the parish website' })).toHaveAttribute(
			'href',
			'https://www.heiliggeist-berlin.de/'
		);
		await expect(page.getByRole('link', { name: 'Get directions on Google Maps' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Message us on Messenger' })).toHaveAttribute(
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

	test('active public event page loads', async ({ page }) => {
		await page.goto(homeEventPath());

		await expect(page).toHaveURL(expectPath(homeEventPath()));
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
