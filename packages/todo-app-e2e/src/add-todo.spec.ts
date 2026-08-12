import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('adds a single todo', async ({ page }) => {
  await page.getByTestId('new-todo-input').fill('ship the demo');
  await page.getByTestId('add-todo').click();

  await expect(page.getByTestId('todo-item')).toHaveCount(1);
  await expect(page.getByTestId('todo-title')).toHaveText('ship the demo');
  await expect(page.getByTestId('remaining-count')).toHaveText('1 left');
});

test('trims whitespace and ignores empty input', async ({ page }) => {
  await page.getByTestId('new-todo-input').fill('   ');
  await page.getByTestId('add-todo').click();
  await expect(page.getByTestId('todo-item')).toHaveCount(0);

  await page.getByTestId('new-todo-input').fill('   walk dog  ');
  await page.getByTestId('add-todo').click();
  await expect(page.getByTestId('todo-title')).toHaveText('walk dog');
});

test('adds multiple todos', async ({ page }) => {
  for (const value of ['one', 'two', 'three']) {
    await page.getByTestId('new-todo-input').fill(value);
    await page.getByTestId('add-todo').click();
  }
  await expect(page.getByTestId('todo-item')).toHaveCount(3);
  await expect(page.getByTestId('remaining-count')).toHaveText('3 left');
});

test('adds multiple todos again', async ({ page }) => {
  for (const value of ['one', 'two', 'three']) {
    await page.getByTestId('new-todo-input').fill(value);
    await page.getByTestId('add-todo').click();
  }
  await expect(page.getByTestId('todo-item')).toHaveCount(3);
  await expect(page.getByTestId('remaining-count')).toHaveText('3 left');
});
