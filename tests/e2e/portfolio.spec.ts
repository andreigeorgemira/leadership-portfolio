import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const CHAPTER_TITLES = [
  'Understanding of Leadership',
  'At the end of this course',
  'The Leader in Me',
  'The Projected Leader',
  'The situation/context',
  'Visualizing Me as a Leader in the Future (The Aspirational Leader)',
  'Leading teams',
  'Ethical leadership',
  'Me as a leader',
];

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  return errors;
}

test.describe('portfolio page', () => {
  test('hero introduces the portfolio without console errors', async ({ page }) => {
    const errors = collectErrors(page);

    await page.goto('/');

    await expect(page).toHaveTitle(/Paula Bravo Quirós/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Developing my self-knowledge as a Leader/);
    expect(errors).toEqual([]);
  });

  test('renders the nine sections of the PDF in order, then the annex', async ({ page }) => {
    await page.goto('/');

    const headings = page.locator('main section[data-chapter-label]:not(#top) h2');

    await expect(headings).toHaveText([...CHAPTER_TITLES, 'Annex']);
  });

  test('shows the questions and answers of the PDF word for word', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { level: 3, name: /How would you evaluate, on a scale from 1 \(low\) to 5 \(high\)/ }),
    ).toBeAttached();
    await expect(page.getByText('I would give it a 3.', { exact: false })).toBeAttached();
    await expect(page.getByText(/my least preferred roles are Coordinator and Monitor Evaluator/)).toBeAttached();
  });

  test('every chart links to the annex images it is read from', async ({ page }) => {
    await page.goto('/');
    const charts = page.locator('main figure.chart');

    await expect(charts).toHaveCount(6);
    for (const chart of await charts.all()) {
      await expect(chart.locator('a[data-lightbox-src]').first()).toBeAttached();
    }
  });

  test('a chart source link opens the scan with its title and close button above the image', async ({ page }) => {
    await page.goto('/#teams');
    const lightbox = page.locator('#lightbox');

    await page.locator('#teams').getByRole('link', { name: /Belbin Self-Perception Inventory, section totals and roles/ }).click();

    await expect(lightbox).toBeVisible();
    await expect(lightbox.locator('[data-lightbox-caption]')).toHaveText(
      'Belbin Self-Perception Inventory, section totals and roles',
    );
    const closeBox = await lightbox.getByRole('button', { name: 'Close' }).boundingBox();
    const imageBox = await lightbox.locator('img').boundingBox();
    expect(closeBox && imageBox && closeBox.y + closeBox.height <= imageBox.y).toBe(true);
  });

  test('contents link scrolls to its chapter', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('navigation', { name: 'Procedure' }).getByRole('link', { name: /Leading teams/ }).click();

    await expect(page).toHaveURL(/#teams$/);
    await expect(page.getByRole('heading', { level: 2, name: 'Leading teams' })).toBeInViewport();
  });

  test('chapters menu opens as a dialog and closes after choosing a chapter', async ({ page }) => {
    await page.goto('/');
    const menu = page.getByRole('dialog', { name: 'Portfolio chapters' });

    await page.getByRole('button', { name: 'Chapters' }).click();
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: /Ethical leadership/ }).click();

    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#ethics$/);
    await expect(page.locator('[data-current-chapter]')).toHaveText('08 · Ethical leadership');
  });

  test('chapters menu closes with Escape', async ({ page }) => {
    await page.goto('/');
    const menu = page.getByRole('dialog', { name: 'Portfolio chapters' });

    await page.getByRole('button', { name: 'Chapters' }).click();
    await expect(menu).toBeVisible();
    await page.keyboard.press('Escape');

    await expect(menu).toBeHidden();
  });

  test('questionnaire scores are computed from the transcribed answers', async ({ page }) => {
    await page.goto('/#evolution');
    const chart = page.locator('#evolution figure');

    await chart.getByText('View as table').click();

    const traitRow = chart.getByRole('row', { name: /Trait emphasis/ });
    await expect(traitRow).toContainText('15');
    await expect(traitRow).toContainText('20');
  });

  test('evidence opens full size in a lightbox and closes with Escape', async ({ page }) => {
    await page.goto('/#evidence');
    const lightbox = page.locator('#lightbox');

    await page.getByRole('link', { name: /Scoring sheet: trait 15/ }).click();

    await expect(lightbox).toBeVisible();
    await expect(lightbox.locator('img')).toHaveJSProperty('complete', true);
    expect(await lightbox.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await expect(lightbox.locator('[data-lightbox-caption]')).toContainText('total scores');

    await page.keyboard.press('Escape');
    await expect(lightbox).toBeHidden();
  });

  for (const name of [/items 9 to 21/, /HIGH5 results/, /Points per section and role totals/]) {
    test(`full-size scan ${name.source} fits the screen without scrolling`, async ({ page }) => {
      await page.goto('/#evidence');
      const lightbox = page.locator('#lightbox');
      const image = lightbox.locator('img');

      await page.getByRole('link', { name }).click();
      await expect(image).toHaveJSProperty('complete', true);

      const viewport = page.viewportSize();
      const box = await image.boundingBox();
      expect(viewport && box).toBeTruthy();
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.y + box!.height).toBeLessThanOrEqual(viewport!.height);
      expect(box!.x + box!.width).toBeLessThanOrEqual(viewport!.width);
      expect(await lightbox.evaluate((dialog) => dialog.scrollHeight <= dialog.clientHeight)).toBe(true);
      await expect(lightbox.getByRole('button', { name: 'Close' })).toBeInViewport();
    });
  }

  test('choosing a chapter in the menu moves keyboard focus to that chapter', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Chapters' }).click();
    await page.getByRole('dialog', { name: 'Portfolio chapters' }).getByRole('link', { name: /Leading teams/ }).click();

    await expect(page.locator('#teams')).toBeFocused();
  });

  test('printing reveals every section, even ones never scrolled into view', async ({ page }) => {
    await page.goto('/');

    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));

    const hidden = await page.$$eval('[data-reveal]', (nodes) =>
      nodes.filter((node) => getComputedStyle(node).opacity !== '1').length,
    );
    expect(hidden).toBe(0);
  });

  test('has no horizontal overflow on a 320px screen', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('/');

    const overflows = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

    expect(overflows).toBe(false);
  });

  test('with reduced motion every reveal is visible without scrolling', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    const hidden = await page.$$eval('[data-reveal]', (nodes) =>
      nodes.filter((node) => getComputedStyle(node).opacity !== '1').length,
    );

    expect(hidden).toBe(0);
  });

  test('passes automated WCAG 2.2 AA checks', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();

    expect(results.violations.map((violation) => `${violation.id}: ${violation.nodes.length}`)).toEqual([]);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('all content is visible, the menu button is hidden and scans open as plain links', async ({ page }) => {
    await page.goto('/');

    const hidden = await page.$$eval('[data-reveal]', (nodes) =>
      nodes.filter((node) => getComputedStyle(node).opacity !== '1').length,
    );
    expect(hidden).toBe(0);
    await expect(page.getByRole('button', { name: 'Chapters' })).toBeHidden();
    await expect(page.getByRole('link', { name: /Scoring sheet: trait 15/ })).toHaveAttribute('href', /\.webp$/);
  });
});
