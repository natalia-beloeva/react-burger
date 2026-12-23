import { TEST_MAIN } from '@/test/test-data';
import { describe, expect, it } from 'vitest';

import {
  clearSelectedIngredient,
  initialState,
  selectedIngredientSlice,
  setSelectedIngredient,
} from '@services/selected-ingredient/selected-ingredient-slice';

const reducer = selectedIngredientSlice.reducer;

describe('selectedIngredientSlice', () => {
  it('returns initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('saves ingredient on setSelectedIngredient', () => {
    expect(reducer(initialState, setSelectedIngredient(TEST_MAIN))).toEqual({
      item: TEST_MAIN,
    });
  });

  it('clears ingredient on clearSelectedIngredient', () => {
    expect(
      reducer({ ...initialState, item: TEST_MAIN }, clearSelectedIngredient())
    ).toEqual(initialState);
  });
});
