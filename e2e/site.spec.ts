import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = [
  '/',
  '/projects',
  '/projects/europe-in-numbers',
  '/projects/income-tracker',
  '/projects/live-translator',
  '/projects/kanban',
  '/about',
  '/contact',
];

const axeScan = (page: Page) =>
  new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();

for (const path of pages) {
  test.describe(path, () => {
    test('has a title, a description, one h1 and social tags', async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(/Thomas Alves/);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https?:\/\/.+\.png$/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');

      // The canonical URL is the clean address Vercel serves, not the .html file behind it.
      const canonical = new URL((await page.locator('link[rel="canonical"]').getAttribute('href')) ?? '');
      expect(canonical.pathname).toBe(path);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical.href);
    });

    for (const colorScheme of ['light', 'dark'] as const) {
      test(`has no accessibility violations in ${colorScheme} mode`, async ({ page }) => {
        await page.emulateMedia({ colorScheme });
        await page.goto(path);
        const { violations } = await axeScan(page);
        expect(violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
      });
    }

    test('fits a 360px screen without sideways scrolling', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test('shows email, LinkedIn and GitHub in the footer', async ({ page }) => {
      await page.goto(path);
      const footer = page.getByRole('contentinfo');
      await expect(footer.getByRole('link', { name: 'Email' })).toHaveAttribute('href', /^mailto:.+@.+/);
      await expect(footer.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', /linkedin\.com\/in\//);
      await expect(footer.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', /github\.com\//);
    });
  });
}

test('the skip link is the first thing the keyboard reaches and moves focus to the content', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'Keyboard test');
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('the theme toggle switches theme and remembers it across pages', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Switch to dark theme' });
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();

  await page.goto('/about');
  // Set by the inline script in <head>, before first paint.
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(background).toBe('rgb(21, 20, 18)');
});

test('the copy button copies the email address and announces it', async ({ page, context, browserName }, info) => {
  test.skip(browserName !== 'chromium' || info.project.name === 'phone', 'Clipboard permissions are Chromium-only');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/contact');
  const email = await page.locator('main a[href^="mailto:"]').first().textContent();
  await page.getByRole('button', { name: 'Copy email' }).first().click();
  await expect(page.getByRole('status').first()).toHaveText('Email address copied to the clipboard.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(email?.trim());
});

test('the home page leads with the role, three projects and a way to get in touch', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(/Front-end developer · .*UTC−3/)).toBeVisible();
  const cards = page.locator('#work article');
  await expect(cards).toHaveCount(3);
  for (const card of await cards.all()) {
    await expect(card.getByRole('link', { name: /^Live demo/ })).toHaveAttribute('href', /^https:\/\//);
    await expect(card.getByRole('link', { name: /^Code/ })).toHaveAttribute('href', /github\.com/);
  }
  await expect(page.getByRole('link', { name: 'Email me' })).toBeVisible();
});

test('every case study follows the template', async ({ page }) => {
  for (const path of pages.filter((p) => p.startsWith('/projects/'))) {
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Live demo' })).toHaveAttribute('href', /^https:\/\//);
    await expect(page.getByRole('link', { name: 'Code on GitHub' })).toHaveAttribute('href', /github\.com/);
    const headings = await page.locator('.prose h2').allTextContents();
    // Markdown turns ' into a typographic apostrophe.
    expect(headings).toEqual(['Problem', 'Approach', 'Challenges', 'Outcome', 'What I’d do differently']);
  }
});

test('the CV downloads as a PDF from the header, footer and contact page', async ({ page, request }) => {
  await page.goto('/contact');
  const links = page.locator('a[href="/thomas-alves-cv.pdf"][download]');
  await expect(links).toHaveCount(3);
  await expect(page.getByRole('contentinfo').getByRole('link', { name: 'CV (PDF)' })).toBeVisible();

  const response = await request.get('/thomas-alves-cv.pdf');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('unknown pages get a friendly 404 with a way home', async ({ page }) => {
  const response = await page.goto('/this-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText("This page doesn't exist.");
  await expect(page.getByRole('main').getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
});
