import { expect, test } from '@playwright/test';

import type { Locator, Page } from '@playwright/test';

const HARS_DIR = './e2e/hars';
const ORDER_NUMBER = 12345;

const BUN = {
  _id: '692889f16bf770001bfeb4cc',
  name: 'Краторная булка N-200i',
  price: 1255,
};
const MAIN = {
  _id: '692889f16bf770001bfeb4d1',
  name: 'Биокотлета из марсианской Магнолии',
  price: 424,
  calories: 4242,
};

const mockApi = async (page: Page): Promise<void> => {
  await page.addInitScript(() => {
    localStorage.setItem('accessToken', 'test-access-token');
    localStorage.setItem('refreshToken', 'test-refresh-token');
  });

  await page.routeFromHAR(`${HARS_DIR}/ingredients.har`, { url: '**/api/ingredients' });
  await page.routeFromHAR(`${HARS_DIR}/user.har`, { url: '**/api/auth/user' });
  await page.routeFromHAR(`${HARS_DIR}/order.har`, { url: '**/api/orders' });
};

test.describe('Constructor page', () => {
  let modal: Locator;
  let modalCloseButton: Locator;
  let bunCard: Locator;
  let mainCard: Locator;

  const openIngredientModal = async (): Promise<void> => {
    await mainCard.click();
    await expect(modal).toBeVisible();
  };

  test.beforeEach(async ({ page }) => {
    await mockApi(page);
    await page.goto('/');

    const ingredientCards = page.getByTestId('ingredient-card');

    modal = page.getByTestId('modal');
    modalCloseButton = modal.getByTestId('modal-close');
    bunCard = ingredientCards.filter({ hasText: BUN.name });
    mainCard = ingredientCards.filter({ hasText: MAIN.name });
  });

  test('shows ingredient details in modal', async ({ page }) => {
    await openIngredientModal();

    await expect(modal).toContainText('Детали ингредиента');
    await expect(modal).toContainText(MAIN.name);
    await expect(modal).toContainText(String(MAIN.calories));
    await expect(page).toHaveURL(`/ingredients/${MAIN._id}`);
  });

  test('closes ingredient modal by close button', async ({ page }) => {
    await openIngredientModal();

    await modalCloseButton.click();

    await expect(modal).toBeHidden();
    await expect(page).toHaveURL('/');
  });

  test('closes ingredient modal by Escape', async ({ page }) => {
    await openIngredientModal();

    await page.keyboard.press('Escape');

    await expect(modal).toBeHidden();
  });

  test('closes ingredient modal by overlay click', async ({ page }) => {
    await openIngredientModal();

    await page.getByTestId('modal-overlay').click({ position: { x: 10, y: 10 } });

    await expect(modal).toBeHidden();
  });

  test('builds a burger with drag and drop and places an order', async ({ page }) => {
    const dropArea = page.getByTestId('constructor-drop-area');
    const orderButton = page.getByRole('button', { name: 'Оформить заказ' });

    await expect(orderButton).toBeDisabled();

    await bunCard.getByText(BUN.name).dragTo(dropArea);
    await expect(dropArea).toContainText(`${BUN.name} (верх)`);
    await expect(dropArea).toContainText(`${BUN.name} (низ)`);
    await expect(bunCard.getByText('2', { exact: true })).toBeVisible();

    await mainCard.scrollIntoViewIfNeeded();
    await mainCard.getByText(MAIN.name).dragTo(dropArea);
    await expect(dropArea).toContainText(MAIN.name);
    await expect(mainCard.getByText('1', { exact: true })).toBeVisible();

    await expect(page.getByTestId('total-price')).toHaveText(
      String(BUN.price * 2 + MAIN.price)
    );

    const orderRequest = page.waitForRequest('**/api/orders');
    await orderButton.click();

    expect((await orderRequest).postDataJSON()).toEqual({
      ingredients: [BUN._id, MAIN._id, BUN._id],
    });

    await expect(modal).toBeVisible();
    await expect(page.getByTestId('order-number')).toHaveText(String(ORDER_NUMBER));

    await modalCloseButton.click();
    await expect(modal).toBeHidden();
    await expect(dropArea).toContainText('Выберите булки');
    await expect(dropArea).toContainText('Выберите начинку');
  });
});
