import type { Location } from 'react-router-dom';

export type TIngredientType = 'bun' | 'sauce' | 'main';

export type TIngredient = {
  _id: string;
  name: string;
  type: TIngredientType;
  proteins: number;
  fat: number;
  carbohydrates: number;
  calories: number;
  price: number;
  image: string;
  image_large: string;
  image_mobile: string;
  __v: number;
};

export type TConstructorIngredient = TIngredient & {
  key: string;
};

export type TOrderStatus = 'created' | 'pending' | 'done';

export type TOrder = {
  _id: string;
  number: number;
  name: string;
  status: TOrderStatus;
  ingredients: string[];
  createdAt: string;
  updatedAt: string;
};

export type TCreatedOrder = Pick<TOrder, 'number'>;

export type TOrdersFeed = {
  orders: TOrder[];
  total: number;
  totalToday: number;
};

export type TOrdersSocketMessage = Partial<TOrdersFeed> & {
  success: boolean;
  message?: string;
};

export type TSocketStatus = 'offline' | 'connecting' | 'online';

export type TUser = {
  email: string;
  name: string;
};

export type TRegisterData = TUser & {
  password: string;
};

export type TUserUpdateData = TRegisterData;

export type TLoginData = Omit<TRegisterData, 'name'>;

export type TResetPasswordData = {
  password: string;
  token: string;
};

export type TLocationState = {
  background?: Location;
  from?: Location;
} | null;
