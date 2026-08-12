import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  for (const value of ['first', 'second', 'third']) {
    await page.getByTestId('new-todo-input').fill(value);
    await page.getByTestId('add-todo').click();
  }
});

test('completing a todo updates the remaining count', async ({ page }) => {
  await page.getByTestId('toggle-todo').first().check();
  await expect(page.getByTestId('remaining-count')).toHaveText('2 left');
});

test('active filter hides completed items', async ({ page }) => {
  await page.getByTestId('toggle-todo').nth(1).check();
  await page.getByTestId('filter-active').click();

  await expect(page.getByTestId('todo-item')).toHaveCount(2);
  await expect(page.getByTestId('todo-title').first()).toHaveText('first');
});

test('completed filter shows only completed items', async ({ page }) => {
  await page.getByTestId('toggle-todo').nth(0).check();
  await page.getByTestId('toggle-todo').nth(2).check();
  await page.getByTestId('filter-completed').click();

  await expect(page.getByTestId('todo-item')).toHaveCount(2);
});

test('remove button removes a todo', async ({ page }) => {
  await page.getByRole('button', { name: 'Remove second' }).click();
  await expect(page.getByTestId('todo-item')).toHaveCount(2);
  await expect(page.getByTestId('remaining-count')).toHaveText('2 left');
});
