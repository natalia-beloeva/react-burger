import { useMemo } from 'react';

import { useAppSelector } from '@services/hooks';
import { selectIngredients } from '@services/ingredients/ingredients-slice';

import type { TOrder } from '@utils/types';

export const useDisplayableOrders = (orders: TOrder[]): TOrder[] => {
  const ingredients = useAppSelector(selectIngredients);

  return useMemo(() => {
    const ingredientIds = new Set(ingredients.map((ingredient) => ingredient._id));

    return orders.filter((order) =>
      order.ingredients.every((id) => ingredientIds.has(id))
    );
  }, [orders, ingredients]);
};
