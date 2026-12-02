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

export type TOrder = {
  number: number;
};

export type TUser = {
  email: string;
  name: string;
};

export type TUserUpdateData = TUser & {
  password: string;
};

export type TLoginData = {
  email: string;
  password: string;
};

export type TRegisterData = TLoginData & {
  name: string;
};

export type TResetPasswordData = {
  password: string;
  token: string;
};

export type TLocationState = {
  background?: Location;
  from?: Location;
} | null;
