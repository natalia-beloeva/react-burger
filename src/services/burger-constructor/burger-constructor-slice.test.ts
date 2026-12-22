import {
  TEST_BUN,
  TEST_CONSTRUCTOR_MAIN,
  TEST_CONSTRUCTOR_SAUCE,
  TEST_MAIN,
} from '@/test/test-data';
import { describe, expect, it } from 'vitest';

import {
  addIngredient,
  burgerConstructorSlice,
  clearConstructor,
  moveIngredient,
  removeIngredient,
} from '@services/burger-constructor/burger-constructor-slice';
import { placeOrder } from '@services/order/order-thunks';

const reducer = burgerConstructorSlice.reducer;

const initialState = {
  bun: null,
  ingredients: [],
};

const filledState = {
  bun: TEST_BUN,
  ingredients: [TEST_CONSTRUCTOR_MAIN, TEST_CONSTRUCTOR_SAUCE],
};

describe('burgerConstructorSlice', () => {
  it('returns initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('sets bun on addIngredient with a bun', () => {
    const state = reducer(initialState, addIngredient(TEST_BUN));

    expect(state.bun).toMatchObject(TEST_BUN);
    expect(state.ingredients).toEqual([]);
  });

  it('appends filling with a unique key', () => {
    const state = reducer(filledState, addIngredient(TEST_MAIN));

    expect(state.ingredients).toHaveLength(3);
    expect(state.ingredients[2]).toMatchObject(TEST_MAIN);
    expect(state.ingredients[2].key).toEqual(expect.any(String));
  });

  it('removes filling by key on removeIngredient', () => {
    const state = reducer(filledState, removeIngredient(TEST_CONSTRUCTOR_MAIN.key));

    expect(state.ingredients).toEqual([TEST_CONSTRUCTOR_SAUCE]);
  });

  it('moves filling on moveIngredient', () => {
    const state = reducer(filledState, moveIngredient({ fromIndex: 0, toIndex: 1 }));

    expect(state.ingredients).toEqual([TEST_CONSTRUCTOR_SAUCE, TEST_CONSTRUCTOR_MAIN]);
  });

  it('clears constructor on clearConstructor', () => {
    expect(reducer(filledState, clearConstructor())).toEqual(initialState);
  });

  it('clears constructor after order is placed', () => {
    const action = placeOrder.fulfilled({ number: 2776 }, 'request-id', [TEST_BUN._id]);

    expect(reducer(filledState, action)).toEqual(initialState);
  });
});
