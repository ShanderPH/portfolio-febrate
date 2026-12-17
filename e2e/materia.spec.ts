import { test, expect } from '@playwright/test';

test('Matéria keeps the same project shortcut through the three scroll positions', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/pt-BR');
  const acts = page.locator('.author-act');
  const link = page.locator('.author-actions .author-cta');
  await expect(acts).toHaveCount(3);
  for (const [index, progress] of [0, 0.5, 0.95].entries()) {
    await page.locator('#author-home').evaluate((section, fraction) => {
      window.scrollTo({ top: (section.getBoundingClientRect().height - innerHeight) * fraction, behavior: 'instant' });
    }, progress);
    await expect(acts.nth(index)).toHaveCSS('opacity', '1');
    await expect(acts.nth((index + 1) % 3)).toHaveCSS('opacity', '0');
    await expect(link).toBeInViewport({ ratio: 1 });
  }
  await link.click();
  await expect(page).toHaveURL(/#projects-section$/);
  await expect(page.locator('#author-work-title')).toBeInViewport();
});

for (const [locale, count] of [['pt-BR', '1 projeto'], ['es', '1 proyecto'], ['en', '1 project']]) {
  test(`Matéria ${locale}: static presentation and keyboard filtering`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('/' + locale);
    await expect(page.locator('.author-actions .author-cta')).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.author-photo')).toBeInViewport();
    for (const element of await page.locator('.author-actions a, .author-nav, .author-act h1, .author-filters button').all()) {
      const box = await element.boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator('.author-stage')).toHaveCSS('position', 'relative');
    for (const act of await page.locator('.author-act').all()) await expect(act).toHaveCSS('opacity', '1');
    await page.locator('#work-helper-cx').scrollIntoViewIfNeeded();
    const filter = page.locator('.author-filters button').last();
    await filter.focus();
    await page.keyboard.press('Enter');
    await expect(filter).toBeFocused();
    await expect(page.locator('.author-filters [aria-live]')).toHaveText(count);
    await expect(page.locator('#work-heimdall-agent')).toBeInViewport();
    await expect(page.locator('#work-heimdall-agent a')).toHaveCount(0);
  });
}
