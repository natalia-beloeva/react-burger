import { TEST_BUN, TEST_MAIN } from '@/test/test-data';
import { describe, expect, it } from 'vitest';

import { ingredientsSlice } from '@services/ingredients/ingredients-slice';
import { fetchIngredients } from '@services/ingredients/ingredients-thunks';

const reducer = ingredientsSlice.reducer;

const initialState = {
  items: [],
  isLoading: true,
  error: null,
};

describe('ingredientsSlice', () => {
  it('returns initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('starts loading and clears error on fetchIngredients.pending', () => {
    const state = { ...initialState, isLoading: false, error: 'Error' };

    expect(reducer(state, fetchIngredients.pending('request-id'))).toEqual({
      ...initialState,
      isLoading: true,
      error: null,
    });
  });

  it('saves ingredients on fetchIngredients.fulfilled', () => {
    const items = [TEST_BUN, TEST_MAIN];

    expect(
      reducer(initialState, fetchIngredients.fulfilled(items, 'request-id'))
    ).toEqual({
      items,
      isLoading: false,
      error: null,
    });
  });

  it('saves error message on fetchIngredients.rejected', () => {
    const action = fetchIngredients.rejected(
      new Error('Server unavailable'),
      'request-id'
    );

    expect(reducer(initialState, action)).toEqual({
      items: [],
      isLoading: false,
      error: 'Server unavailable',
    });
  });
});
