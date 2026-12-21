import { expect, test } from '@playwright/test';

import { TEST_BUN, TEST_MAIN, TEST_SAUCE, TEST_USER } from '../src/test/test-data';

import type { Page } from '@playwright/test';

const ORDER_NUMBER = 12345;

const mockApi = async (page: Page): Promise<void> => {
  await page.addInitScript(() => {
    localStorage.setItem('accessToken', 'test-access-token');
    localStorage.setItem('refreshToken', 'test-refresh-token');
  });

  await page.route('**/api/ingredients', (route) =>
    route.fulfill({ json: { success: true, data: [TEST_BUN, TEST_SAUCE, TEST_MAIN] } })
  );

  await page.route('**/api/auth/user', (route) =>
    route.fulfill({ json: { success: true, user: TEST_USER } })
  );

  await page.route('**/api/orders', (route) =>
    route.fulfill({
      json: { success: true, name: 'Test burger', order: { number: ORDER_NUMBER } },
    })
  );
};

test.describe('Constructor page', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
    await page.goto('/');
  });

  test('opens ingredient details modal and closes it in every way', async ({ page }) => {
    const card = page.getByTestId('ingredient-card').filter({ hasText: TEST_MAIN.name });
    const modal = page.getByTestId('modal');

    await card.click();
    await expect(modal).toBeVisible();
    await expect(modal).toContainText('Детали ингредиента');
    await expect(modal).toContainText(TEST_MAIN.name);
    await expect(modal).toContainText(String(TEST_MAIN.calories));
    await expect(page).toHaveURL(`/ingredients/${TEST_MAIN._id}`);

    await modal.getByTestId('modal-close').click();
    await expect(modal).toBeHidden();
    await expect(page).toHaveURL('/');

    await card.click();
    await expect(modal).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();

    await card.click();
    await expect(modal).toBeVisible();
    await page.getByTestId('modal-overlay').click({ position: { x: 10, y: 10 } });
    await expect(modal).toBeHidden();
  });

  test('builds a burger with drag and drop and places an order', async ({ page }) => {
    const dropArea = page.getByTestId('constructor-drop-area');
    const bunCard = page
      .getByTestId('ingredient-card')
      .filter({ hasText: TEST_BUN.name });
    const mainCard = page
      .getByTestId('ingredient-card')
      .filter({ hasText: TEST_MAIN.name });
    const orderButton = page.getByRole('button', { name: 'Оформить заказ' });

    await expect(orderButton).toBeDisabled();

    await bunCard.dragTo(dropArea);
    await expect(dropArea).toContainText(`${TEST_BUN.name} (верх)`);
    await expect(dropArea).toContainText(`${TEST_BUN.name} (низ)`);
    await expect(bunCard.getByText('2', { exact: true })).toBeVisible();

    await mainCard.scrollIntoViewIfNeeded();
    await mainCard.dragTo(dropArea);
    await expect(dropArea).toContainText(TEST_MAIN.name);
    await expect(mainCard.getByText('1', { exact: true })).toBeVisible();

    await expect(page.getByTestId('total-price')).toHaveText(
      String(TEST_BUN.price * 2 + TEST_MAIN.price)
    );

    const orderRequest = page.waitForRequest('**/api/orders');
    await orderButton.click();

    expect((await orderRequest).postDataJSON()).toEqual({
      ingredients: [TEST_BUN._id, TEST_MAIN._id, TEST_BUN._id],
    });

    const modal = page.getByTestId('modal');
    await expect(modal).toBeVisible();
    await expect(page.getByTestId('order-number')).toHaveText(String(ORDER_NUMBER));

    await modal.getByTestId('modal-close').click();
    await expect(modal).toBeHidden();
    await expect(dropArea).toContainText('Выберите булки');
    await expect(dropArea).toContainText('Выберите начинку');
  });
});
