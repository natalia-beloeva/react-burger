import type { TIngredientType, TOrderStatus } from '@utils/types';

export const BASE_URL = 'https://new-stellarburgers.education-services.ru/api';
export const SOCKET_BASE_URL = 'wss://new-stellarburgers.education-services.ru';

export const INGREDIENTS_URL = `${BASE_URL}/ingredients`;
export const ORDERS_URL = `${BASE_URL}/orders`;
export const REGISTER_URL = `${BASE_URL}/auth/register`;
export const LOGIN_URL = `${BASE_URL}/auth/login`;
export const LOGOUT_URL = `${BASE_URL}/auth/logout`;
export const TOKEN_URL = `${BASE_URL}/auth/token`;
export const USER_URL = `${BASE_URL}/auth/user`;
export const FORGOT_PASSWORD_URL = `${BASE_URL}/password-reset`;
export const RESET_PASSWORD_URL = `${BASE_URL}/password-reset/reset`;

export const FEED_SOCKET_URL = `${SOCKET_BASE_URL}/orders/all`;
export const PROFILE_ORDERS_SOCKET_URL = `${SOCKET_BASE_URL}/orders`;
export const SOCKET_RECONNECT_DELAY = 3000;

export const ACCESS_TOKEN_KEY = 'accessToken';
export const REFRESH_TOKEN_KEY = 'refreshToken';
export const RESET_PASSWORD_FLAG_KEY = 'resetPasswordAllowed';

export const JSON_HEADERS = {
  'Content-Type': 'application/json',
};

export const AUTH_ERROR_STATUSES = [401, 403];
export const BEARER_PREFIX = 'Bearer ';
export const INVALID_TOKEN_MESSAGE = 'Invalid or missing token';

export const INGREDIENT_CATEGORIES: { type: TIngredientType; title: string }[] = [
  { type: 'bun', title: 'Булки' },
  { type: 'sauce', title: 'Соусы' },
  { type: 'main', title: 'Начинки' },
];

export const INGREDIENT_DND_TYPE = 'ingredient';
export const CONSTRUCTOR_INGREDIENT_DND_TYPE = 'constructor-ingredient';

export const ORDER_STATUS_NAMES: Record<TOrderStatus, string> = {
  created: 'Создан',
  pending: 'Готовится',
  done: 'Выполнен',
};

export const ORDER_NUMBER_LENGTH = 6;
export const ORDER_CARD_INGREDIENTS_LIMIT = 6;
export const FEED_STATS_ORDERS_LIMIT = 20;
