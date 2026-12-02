import {
  INGREDIENTS_URL,
  LOGIN_URL,
  LOGOUT_URL,
  ORDERS_URL,
  REGISTER_URL,
} from '@utils/constants';
import { getRefreshToken } from '@utils/tokens';

import type {
  TIngredient,
  TLoginData,
  TOrder,
  TRegisterData,
  TUser,
} from '@utils/types';

type TServerResponse = {
  success: boolean;
  message?: string;
};

type TIngredientsResponse = TServerResponse & {
  data: TIngredient[];
};

type TOrderResponse = TServerResponse & {
  name: string;
  order: TOrder;
};

export type TAuthResponse = TServerResponse & {
  accessToken: string;
  refreshToken: string;
  user: TUser;
};

type TRequestOptions = Omit<RequestInit, 'headers'> & {
  headers?: Record<string, string>;
};

const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
};

const checkResponse = async <T extends TServerResponse>(
  response: Response,
  errorMessage: string
): Promise<T> => {
  const responseBody = (await response.json().catch(() => null)) as T | null;

  if (!response.ok || !responseBody?.success) {
    throw new Error(responseBody?.message ?? errorMessage);
  }

  return responseBody;
};

const request = async <T extends TServerResponse>(
  url: string,
  options: TRequestOptions,
  errorMessage: string
): Promise<T> => {
  const response = await fetch(url, {
    ...options,
    headers: { ...DEFAULT_HEADERS, ...options.headers },
  });

  return checkResponse<T>(response, errorMessage);
};

export const getIngredients = async (): Promise<TIngredient[]> => {
  const responseBody = await request<TIngredientsResponse>(
    INGREDIENTS_URL,
    { method: 'GET' },
    'Не удалось загрузить ингредиенты'
  );

  return responseBody.data;
};

export const createOrder = async (ingredientIds: string[]): Promise<TOrder> => {
  const responseBody = await request<TOrderResponse>(
    ORDERS_URL,
    { method: 'POST', body: JSON.stringify({ ingredients: ingredientIds }) },
    'Не удалось создать заказ'
  );

  return responseBody.order;
};

export const register = (data: TRegisterData): Promise<TAuthResponse> =>
  request<TAuthResponse>(
    REGISTER_URL,
    { method: 'POST', body: JSON.stringify(data) },
    'Не удалось зарегистрироваться'
  );

export const login = (data: TLoginData): Promise<TAuthResponse> =>
  request<TAuthResponse>(
    LOGIN_URL,
    { method: 'POST', body: JSON.stringify(data) },
    'Не удалось войти'
  );

export const logout = async (): Promise<void> => {
  await request<TServerResponse>(
    LOGOUT_URL,
    { method: 'POST', body: JSON.stringify({ token: getRefreshToken() }) },
    'Не удалось выйти'
  );
};
