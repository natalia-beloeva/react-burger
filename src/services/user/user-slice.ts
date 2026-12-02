import { createAsyncThunk, createSlice, isPending, isRejected } from '@reduxjs/toolkit';

import { login, logout, register } from '@utils/api';
import { removeTokens, saveTokens } from '@utils/local-storage';

import type { TAuthResponse } from '@utils/api';
import type { TLoginData, TRegisterData, TUser } from '@utils/types';

type TUserState = {
  user: TUser | null;
  isLoading: boolean;
  error: string | null;
};

const initialState: TUserState = {
  user: null,
  isLoading: false,
  error: null,
};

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

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
      })
      .addMatcher(isPending(registerUser, loginUser, logoutUser), (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addMatcher(isRejected(registerUser, loginUser, logoutUser), (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Ошибка авторизации';
      });
  },
  selectors: {
    selectUser: (state) => state.user,
    selectUserLoading: (state) => state.isLoading,
    selectUserError: (state) => state.error,
  },
});

export const { selectUser, selectUserLoading, selectUserError } = userSlice.selectors;
