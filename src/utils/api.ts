import {
  AUTH_ERROR_STATUSES,
  BEARER_PREFIX,
  FORGOT_PASSWORD_URL,
  INGREDIENTS_URL,
  JSON_HEADERS,
  LOGIN_URL,
  LOGOUT_URL,
  ORDERS_URL,
  REGISTER_URL,
  RESET_PASSWORD_URL,
  TOKEN_URL,
  USER_URL,
} from '@utils/constants';
import { getAccessToken, getRefreshToken, saveTokens } from '@utils/local-storage';
import { ServerError } from '@utils/server-error';

import type {
  TCreatedOrder,
  TIngredient,
  TLoginData,
  TOrder,
  TRegisterData,
  TResetPasswordData,
  TUser,
  TUserUpdateData,
} from '@utils/types';

type TServerResponse = {
  success: boolean;
  message?: string;
};

type TIngredientsResponse = TServerResponse & {
  data: TIngredient[];
};

type TCreateOrderResponse = TServerResponse & {
  name: string;
  order: TCreatedOrder;
};

type TOrderResponse = TServerResponse & {
  order: TOrder;
};

type TTokensResponse = TServerResponse & {
  accessToken: string;
  refreshToken: string;
};

export type TAuthResponse = TTokensResponse & {
  user: TUser;
};

type TUserResponse = TServerResponse & {
  user: TUser;
};

type TRequestOptions = Omit<RequestInit, 'headers'> & {
  headers?: Record<string, string>;
};

const checkResponse = async <T extends TServerResponse>(
  response: Response,
  errorMessage: string
): Promise<T> => {
  const responseBody = (await response.json().catch(() => null)) as T | null;

  if (!response.ok || !responseBody?.success) {
    throw new ServerError(responseBody?.message ?? errorMessage, response.status);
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
    headers: { ...(options.body ? JSON_HEADERS : {}), ...options.headers },
  });

  return checkResponse<T>(response, errorMessage);
};

export const refreshTokens = async (): Promise<void> => {
  const responseBody = await request<TTokensResponse>(
    TOKEN_URL,
    { method: 'POST', body: JSON.stringify({ token: getRefreshToken() }) },
    'Не удалось обновить токен'
  );

  saveTokens(responseBody.accessToken, responseBody.refreshToken);
};

const requestWithRefresh = async <T extends TServerResponse>(
  url: string,
  options: TRequestOptions,
  errorMessage: string
): Promise<T> => {
  const sendRequest = (): Promise<T> =>
    request<T>(
      url,
      {
        ...options,
        headers: {
          ...options.headers,
          authorization: `${BEARER_PREFIX}${getAccessToken() ?? ''}`,
        },
      },
      errorMessage
    );

  try {
    return await sendRequest();
  } catch (error) {
    const isAuthError =
      error instanceof ServerError && AUTH_ERROR_STATUSES.includes(error.status);

    if (!isAuthError || !getRefreshToken()) {
      throw error;
    }

    await refreshTokens();

    return sendRequest();
  }
};

export const getIngredients = async (): Promise<TIngredient[]> => {
  const responseBody = await request<TIngredientsResponse>(
    INGREDIENTS_URL,
    { method: 'GET' },
    'Не удалось загрузить ингредиенты'
  );

  return responseBody.data;
};

export const createOrder = async (ingredientIds: string[]): Promise<TCreatedOrder> => {
  const responseBody = await requestWithRefresh<TCreateOrderResponse>(
    ORDERS_URL,
    { method: 'POST', body: JSON.stringify({ ingredients: ingredientIds }) },
    'Не удалось создать заказ'
  );

  return responseBody.order;
};

export const getOrder = async (orderId: string): Promise<TOrder> => {
  const responseBody = await request<TOrderResponse>(
    `${ORDERS_URL}/${orderId}`,
    { method: 'GET' },
    'Не удалось загрузить заказ'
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

export const forgotPassword = async (email: string): Promise<void> => {
  await request<TServerResponse>(
    FORGOT_PASSWORD_URL,
    { method: 'POST', body: JSON.stringify({ email }) },
    'Не удалось отправить письмо для восстановления пароля'
  );
};

export const resetPassword = async (data: TResetPasswordData): Promise<void> => {
  await request<TServerResponse>(
    RESET_PASSWORD_URL,
    { method: 'POST', body: JSON.stringify(data) },
    'Не удалось сбросить пароль'
  );
};

export const getUser = async (): Promise<TUser> => {
  const responseBody = await requestWithRefresh<TUserResponse>(
    USER_URL,
    { method: 'GET' },
    'Не удалось загрузить данные пользователя'
  );

  return responseBody.user;
};

export const updateUser = async (data: TUserUpdateData): Promise<TUser> => {
  const responseBody = await requestWithRefresh<TUserResponse>(
    USER_URL,
    { method: 'PATCH', body: JSON.stringify(data) },
    'Не удалось обновить данные пользователя'
  );

  return responseBody.user;
};
