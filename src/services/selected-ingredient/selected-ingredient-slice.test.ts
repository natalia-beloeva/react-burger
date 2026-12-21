import { TEST_MAIN } from '@/test/test-data';
import { describe, expect, it } from 'vitest';

import {
  clearSelectedIngredient,
  selectedIngredientSlice,
  setSelectedIngredient,
} from '@services/selected-ingredient/selected-ingredient-slice';

const reducer = selectedIngredientSlice.reducer;

describe('selectedIngredientSlice', () => {
  it('returns initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual({ item: null });
  });

  it('saves ingredient on setSelectedIngredient', () => {
    expect(reducer({ item: null }, setSelectedIngredient(TEST_MAIN))).toEqual({
      item: TEST_MAIN,
    });
  });

  it('clears ingredient on clearSelectedIngredient', () => {
    expect(reducer({ item: TEST_MAIN }, clearSelectedIngredient())).toEqual({
      item: null,
    });
  });
});
