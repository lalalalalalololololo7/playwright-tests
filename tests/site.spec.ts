import { test, expect } from '@playwright/test';

test.describe('Тестирование сайта playwright.dev', () => {

  // 1. Проверка наличия текстов на странице
  test('главная страница содержит ожидаемые тексты', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    await expect(page).toHaveTitle(/Playwright/);
    await expect(
      page.getByText('Full-featured test runner with auto-waiting', { exact: false })
    ).toBeVisible();
  });

  // 2. Работа с интерактивными элементами и формой поиска
  test('поиск по документации показывает результаты', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    await page.getByRole('button', { name: /search/i }).first().click();
    await page.getByPlaceholder(/search/i).fill('locator');

    await expect(
      page.getByRole('link', { name: /locator/i }).first()
    ).toBeVisible();
  });

  // 3. Переход на другую страницу сайта
  test('переход со главной на страницу документации', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    await page.getByRole('link', { name: 'Docs' }).first().click();

    await expect(page).toHaveURL(/.*docs/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

});
