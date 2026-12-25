import {test,expect} from '@playwright/test';

test('Change city and units', async ({page}) => {
  await page.goto('/');
  await page.getByRole('link',{name:/Weather atlas/}).click();
  await page.getByLabel('City').selectOption('Mumbai');
  await page.getByLabel('Units').selectOption('°F');
  await expect(page.getByText('D1 88°F')).toBeVisible();
});

test('Retry failed forecast', async ({page}) => {
  await page.route('**/cities.json', r => r.fulfill({status:503}), {times:1});
  await page.goto('/projects/weather/');
  await page.getByText('Retry').click();
  await expect(page.getByText(/Pune ·/)).toBeVisible();
});

test('Add, filter, reload and remove', async ({page}) => {
  await page.goto('/projects/expenses/');
  await page.getByLabel('Purchase').fill('Lunch');
  await page.getByLabel('Amount').fill('120.50');
  await page.getByText('Add expense').click();
  await expect(page.getByRole('heading',{level:2})).toContainText('120.50');
  await page.getByLabel('Show').selectOption('Travel');
  await expect(page.getByText('No matching expenses.')).toBeVisible();
  await page.reload();
  await page.getByLabel('Remove Lunch').click();
  await expect(page.getByText('No matching expenses.')).toBeVisible();
});

test('Phone layout fits', async ({page}) => {
  await page.setViewportSize({width:360,height:780});
  for (const path of ['/','/projects/weather/','/projects/expenses/','/projects/business/','/projects/travel/','/projects/portfolio/']) {
    await page.goto(path);
    await expect(page.locator('main')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  }
});

test('New labs and live response', async ({page}) => {
  await page.goto('/projects/business/');
  await page.getByText('Get quote').click();
  await expect(page.getByRole('status')).toContainText('1000');
  await page.goto('/projects/travel/');
  await expect(page.locator('article')).toHaveCount(2);
  await page.goto('/projects/portfolio/#backend');
  await expect(page.getByText('Spring Framework')).toBeVisible();
  await page.route('https://api.open-meteo.com/**',r => r.fulfill({json:{daily:{temperature_2m_max:[21,22,23,24,25]}}}));
  await page.goto('/projects/weather/');
  await expect(page.getByText(/Pune ·/)).toBeVisible();
  await page.locator('#live').click();
  await expect(page.locator('#source')).toContainText('Live forecast');
});
