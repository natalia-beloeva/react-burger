import { TEST_BUN } from '@/test/test-data';
import { describe, expect, it } from 'vitest';

import { clearOrder, orderSlice } from '@services/order/order-slice';
import { placeOrder } from '@services/order/order-thunks';

const reducer = orderSlice.reducer;
const ingredientIds = [TEST_BUN._id, TEST_BUN._id];

const initialState = {
  item: null,
  isLoading: false,
  error: null,
};

describe('orderSlice', () => {
  it('returns initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('starts loading and clears error on placeOrder.pending', () => {
    const state = { ...initialState, error: 'Error' };

    expect(reducer(state, placeOrder.pending('request-id', ingredientIds))).toEqual({
      item: null,
      isLoading: true,
      error: null,
    });
  });

  it('saves order on placeOrder.fulfilled', () => {
    const action = placeOrder.fulfilled({ number: 2776 }, 'request-id', ingredientIds);

    expect(reducer({ ...initialState, isLoading: true }, action)).toEqual({
      item: { number: 2776 },
      isLoading: false,
      error: null,
    });
  });

  it('saves error message on placeOrder.rejected', () => {
    const action = placeOrder.rejected(
      new Error('Unauthorized'),
      'request-id',
      ingredientIds
    );

    expect(reducer({ ...initialState, isLoading: true }, action)).toEqual({
      item: null,
      isLoading: false,
      error: 'Unauthorized',
    });
  });

  it('clears order and error on clearOrder', () => {
    const state = { item: { number: 2776 }, isLoading: false, error: 'Error' };

    expect(reducer(state, clearOrder())).toEqual(initialState);
  });
});
