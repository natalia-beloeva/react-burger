import { createAsyncThunk } from '@reduxjs/toolkit';

import { getUser, login, logout, register, updateUser } from '@utils/api';
import { getAccessToken, removeTokens, saveTokens } from '@utils/local-storage';

import type { TAuthResponse } from '@utils/api';
import type { TLoginData, TRegisterData, TUser } from '@utils/types';

const saveAuthResponse = ({ user, accessToken, refreshToken }: TAuthResponse): TUser => {
  saveTokens(accessToken, refreshToken);

  return user;
};

export const registerUser = createAsyncThunk(
  'user/register',
  async (data: TRegisterData) => saveAuthResponse(await register(data))
);

export const loginUser = createAsyncThunk('user/login', async (data: TLoginData) =>
  saveAuthResponse(await login(data))
);

export const logoutUser = createAsyncThunk('user/logout', async () => {
  await logout();
  removeTokens();
});

export const updateUserData = createAsyncThunk('user/update', updateUser);

export const checkUserAuth = createAsyncThunk('user/checkAuth', async () => {
  if (!getAccessToken()) {
    return null;
  }

  try {
    return await getUser();
  } catch (error) {
    removeTokens();
    throw error;
  }
});
