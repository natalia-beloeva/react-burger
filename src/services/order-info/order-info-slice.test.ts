import { TEST_ORDER } from '@/test/test-data';
import { describe, expect, it } from 'vitest';

import { clearOrderInfo, orderInfoSlice } from '@services/order-info/order-info-slice';
import { fetchOrder } from '@services/order-info/order-info-thunks';

const reducer = orderInfoSlice.reducer;

const initialState = {
  item: null,
  isLoading: false,
  error: null,
};

describe('orderInfoSlice', () => {
  it('returns initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('starts loading and clears error on fetchOrder.pending', () => {
    const state = { ...initialState, error: 'Error' };

    expect(reducer(state, fetchOrder.pending('request-id', TEST_ORDER._id))).toEqual({
      item: null,
      isLoading: true,
      error: null,
    });
  });

  it('saves order on fetchOrder.fulfilled', () => {
    const action = fetchOrder.fulfilled(TEST_ORDER, 'request-id', TEST_ORDER._id);

    expect(reducer({ ...initialState, isLoading: true }, action)).toEqual({
      item: TEST_ORDER,
      isLoading: false,
      error: null,
    });
  });

  it('saves error message on fetchOrder.rejected', () => {
    const action = fetchOrder.rejected(
      new Error('Order not found'),
      'request-id',
      TEST_ORDER._id
    );

    expect(reducer({ ...initialState, isLoading: true }, action)).toEqual({
      item: null,
      isLoading: false,
      error: 'Order not found',
    });
  });

  it('resets state on clearOrderInfo', () => {
    const state = { item: TEST_ORDER, isLoading: true, error: 'Error' };

    expect(reducer(state, clearOrderInfo())).toEqual(initialState);
  });
});
