import type { TConstructorIngredient, TIngredient, TOrder, TUser } from '@utils/types';

export const TEST_BUN: TIngredient = {
  _id: 'bun-id',
  name: 'Crater bun N-200i',
  type: 'bun',
  proteins: 80,
  fat: 24,
  carbohydrates: 53,
  calories: 420,
  price: 1255,
  image: 'bun.png',
  image_large: 'bun-large.png',
  image_mobile: 'bun-mobile.png',
  __v: 0,
};

export const TEST_MAIN: TIngredient = {
  ...TEST_BUN,
  _id: 'main-id',
  name: 'Martian Magnolia bio cutlet',
  type: 'main',
  price: 424,
};

export const TEST_SAUCE: TIngredient = {
  ...TEST_BUN,
  _id: 'sauce-id',
  name: 'Spicy-X sauce',
  type: 'sauce',
  price: 90,
};

export const TEST_CONSTRUCTOR_MAIN: TConstructorIngredient = {
  ...TEST_MAIN,
  key: 'main-key',
};
export const TEST_CONSTRUCTOR_SAUCE: TConstructorIngredient = {
  ...TEST_SAUCE,
  key: 'sauce-key',
};

export const TEST_ORDER: TOrder = {
  _id: 'order-id',
  number: 2776,
  name: 'Crater bio-martian burger',
  status: 'done',
  ingredients: [TEST_BUN._id, TEST_MAIN._id, TEST_BUN._id],
  createdAt: '2026-12-14T16:48:23.546Z',
  updatedAt: '2026-12-14T16:48:38.585Z',
};

export const TEST_USER: TUser = {
  email: 'test@example.com',
  name: 'Test',
};
