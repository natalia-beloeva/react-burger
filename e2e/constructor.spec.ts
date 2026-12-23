import { expect, test } from '@playwright/test';

import { ConstructorPage } from './pages/constructor-page';

import type { Page } from '@playwright/test';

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
  let constructorPage: ConstructorPage;

  test.beforeEach(async ({ page }) => {
    await mockApi(page);

    constructorPage = new ConstructorPage(page);
    await constructorPage.goto();
  });

  test('shows ingredient details in modal', async ({ page }) => {
    const { modal } = constructorPage;

    await constructorPage.openIngredientModal(MAIN.name);

    await expect(modal).toContainText('Детали ингредиента');
    await expect(modal).toContainText(MAIN.name);
    await expect(modal).toContainText(String(MAIN.calories));
    await expect(page).toHaveURL(`/ingredients/${MAIN._id}`);
  });

  test('closes ingredient modal by close button', async ({ page }) => {
    await constructorPage.openIngredientModal(MAIN.name);

    await constructorPage.closeModal();

    await expect(constructorPage.modal).toBeHidden();
    await expect(page).toHaveURL('/');
  });

  test('closes ingredient modal by Escape', async ({ page }) => {
    await constructorPage.openIngredientModal(MAIN.name);

    await page.keyboard.press('Escape');

    await expect(constructorPage.modal).toBeHidden();
  });

  test('closes ingredient modal by overlay click', async () => {
    await constructorPage.openIngredientModal(MAIN.name);

    await constructorPage.closeModalByOverlay();

    await expect(constructorPage.modal).toBeHidden();
  });

  test('builds a burger with drag and drop and places an order', async ({ page }) => {
    const { dropArea, orderButton, modal } = constructorPage;

    await expect(orderButton).toBeDisabled();

    await constructorPage.dragIngredient(BUN.name);
    await expect(dropArea).toContainText(`${BUN.name} (верх)`);
    await expect(dropArea).toContainText(`${BUN.name} (низ)`);
    await expect(constructorPage.getIngredientCounter(BUN.name, 2)).toBeVisible();

    await constructorPage.dragIngredient(MAIN.name);
    await expect(dropArea).toContainText(MAIN.name);
    await expect(constructorPage.getIngredientCounter(MAIN.name, 1)).toBeVisible();

    await expect(constructorPage.totalPrice).toHaveText(
      String(BUN.price * 2 + MAIN.price)
    );

    const orderRequest = page.waitForRequest('**/api/orders');
    await orderButton.click();

    expect((await orderRequest).postDataJSON()).toEqual({
      ingredients: [BUN._id, MAIN._id, BUN._id],
    });

    await expect(modal).toBeVisible();
    await expect(constructorPage.orderNumber).toHaveText(String(ORDER_NUMBER));

    await constructorPage.closeModal();
    await expect(modal).toBeHidden();
    await expect(dropArea).toContainText('Выберите булки');
    await expect(dropArea).toContainText('Выберите начинку');
  });
});
