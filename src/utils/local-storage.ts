import {
  ACCESS_TOKEN_KEY,
  BEARER_PREFIX,
  REFRESH_TOKEN_KEY,
  RESET_PASSWORD_FLAG_KEY,
} from '@utils/constants';

export const getAccessToken = (): string | null =>
  localStorage.getItem(ACCESS_TOKEN_KEY);

export const getRefreshToken = (): string | null =>
  localStorage.getItem(REFRESH_TOKEN_KEY);

export const saveTokens = (accessToken: string, refreshToken: string): void => {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken.replace(BEARER_PREFIX, ''));
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
};

export const removeTokens = (): void => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
};

export const setResetPasswordFlag = (): void => {
  localStorage.setItem(RESET_PASSWORD_FLAG_KEY, 'true');
};

export const hasResetPasswordFlag = (): boolean =>
  localStorage.getItem(RESET_PASSWORD_FLAG_KEY) === 'true';

export const removeResetPasswordFlag = (): void => {
  localStorage.removeItem(RESET_PASSWORD_FLAG_KEY);
};
