import { createAsyncThunk, createSlice, isPending, isRejected } from '@reduxjs/toolkit';

import { getUser, login, logout, register, updateUser } from '@utils/api';
import { getAccessToken, removeTokens, saveTokens } from '@utils/local-storage';

import type { TAuthResponse } from '@utils/api';
import type { TLoginData, TRegisterData, TUser } from '@utils/types';

type TUserState = {
  user: TUser | null;
  isAuthChecked: boolean;
  isLoading: boolean;
  error: string | null;
};

const initialState: TUserState = {
  user: null,
  isAuthChecked: false,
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

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearUserError: (state) => {
      state.error = null;
    },
  },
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
      .addCase(updateUserData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(checkUserAuth.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addCase(checkUserAuth.rejected, (state) => {
        state.user = null;
        state.isAuthChecked = true;
      })
      .addMatcher(
        isPending(registerUser, loginUser, logoutUser, updateUserData),
        (state) => {
          state.isLoading = true;
          state.error = null;
        }
      )
      .addMatcher(
        isRejected(registerUser, loginUser, logoutUser, updateUserData),
        (state, action) => {
          state.isLoading = false;
          state.error = action.error.message ?? 'Ошибка авторизации';
        }
      );
  },
  selectors: {
    selectUser: (state) => state.user,
    selectIsAuthChecked: (state) => state.isAuthChecked,
    selectUserLoading: (state) => state.isLoading,
    selectUserError: (state) => state.error,
  },
});

export const { clearUserError } = userSlice.actions;
export const { selectUser, selectIsAuthChecked, selectUserLoading, selectUserError } =
  userSlice.selectors;
