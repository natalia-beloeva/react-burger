import { expect } from '@playwright/test';

import type { Locator, Page } from '@playwright/test';

export class ConstructorPage {
  readonly page: Page;
  readonly ingredientCards: Locator;
  readonly dropArea: Locator;
  readonly totalPrice: Locator;
  readonly orderButton: Locator;
  readonly orderNumber: Locator;
  readonly modal: Locator;
  readonly modalCloseButton: Locator;
  readonly modalOverlay: Locator;

  constructor(page: Page) {
    this.page = page;
    this.ingredientCards = page.getByTestId('ingredient-card');
    this.dropArea = page.getByTestId('constructor-drop-area');
    this.totalPrice = page.getByTestId('total-price');
    this.orderButton = page.getByRole('button', { name: 'Оформить заказ' });
    this.orderNumber = page.getByTestId('order-number');
    this.modal = page.getByTestId('modal');
    this.modalCloseButton = this.modal.getByTestId('modal-close');
    this.modalOverlay = page.getByTestId('modal-overlay');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  getIngredientCard(name: string): Locator {
    return this.ingredientCards.filter({ hasText: name });
  }

  getIngredientCounter(name: string, count: number): Locator {
    return this.getIngredientCard(name).getByText(String(count), { exact: true });
  }

  async openIngredientModal(name: string): Promise<void> {
    await this.getIngredientCard(name).click();
    await expect(this.modal).toBeVisible();
  }

  async dragIngredient(name: string): Promise<void> {
    const card = this.getIngredientCard(name);

    await card.scrollIntoViewIfNeeded();
    await card.getByText(name).dragTo(this.dropArea);
  }

  async closeModal(): Promise<void> {
    await this.modalCloseButton.click();
  }

  async closeModalByOverlay(): Promise<void> {
    await this.modalOverlay.click({ position: { x: 10, y: 10 } });
  }
}
