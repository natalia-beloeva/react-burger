import { combineSlices } from '@reduxjs/toolkit';

import { burgerConstructorSlice } from '@services/burger-constructor/burger-constructor-slice';
import { feedSlice } from '@services/feed/feed-slice';
import { ingredientsSlice } from '@services/ingredients/ingredients-slice';
import { orderInfoSlice } from '@services/order-info/order-info-slice';
import { orderSlice } from '@services/order/order-slice';
import { profileOrdersSlice } from '@services/profile-orders/profile-orders-slice';
import { selectedIngredientSlice } from '@services/selected-ingredient/selected-ingredient-slice';
import { userSlice } from '@services/user/user-slice';

export const rootReducer = combineSlices(
  ingredientsSlice,
  selectedIngredientSlice,
  orderSlice,
  orderInfoSlice,
  burgerConstructorSlice,
  userSlice,
  feedSlice,
  profileOrdersSlice
);
