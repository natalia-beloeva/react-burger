import { useMemo } from 'react';

import { useAppSelector } from '@services/hooks';
import { selectIngredients } from '@services/ingredients/ingredients-slice';

import type { TIngredient } from '@utils/types';

type TOrderIngredient = {
  ingredient: TIngredient;
  count: number;
};

type TUseOrderIngredients = {
  orderIngredients: TOrderIngredient[];
  totalPrice: number;
};

export const useOrderIngredients = (ingredientIds: string[]): TUseOrderIngredients => {
  const ingredients = useAppSelector(selectIngredients);

  return useMemo(() => {
    const ingredientsById = new Map(
      ingredients.map((ingredient) => [ingredient._id, ingredient])
    );
    const orderIngredientsById = new Map<string, TOrderIngredient>();
    let totalPrice = 0;

    ingredientIds.forEach((id) => {
      const ingredient = ingredientsById.get(id);

      if (!ingredient) {
        return;
      }

      totalPrice += ingredient.price;

      const orderIngredient = orderIngredientsById.get(id);

      if (orderIngredient) {
        orderIngredient.count += 1;
      } else {
        orderIngredientsById.set(id, { ingredient, count: 1 });
      }
    });

    return { orderIngredients: [...orderIngredientsById.values()], totalPrice };
  }, [ingredients, ingredientIds]);
};
