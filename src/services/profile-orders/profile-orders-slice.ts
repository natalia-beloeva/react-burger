import { createAction, createSlice } from '@reduxjs/toolkit';

import { isValidOrder } from '@utils/is-valid-order';

import type { PayloadAction } from '@reduxjs/toolkit';
import type { TOrder, TOrdersSocketMessage, TSocketStatus } from '@utils/types';

type TProfileOrdersState = {
  orders: TOrder[];
  status: TSocketStatus;
  isLoaded: boolean;
  error: string | null;
};

export const initialState: TProfileOrdersState = {
  orders: [],
  status: 'offline',
  isLoaded: false,
  error: null,
};

export const profileOrdersConnect = createAction<string>('profileOrders/connect');
export const profileOrdersDisconnect = createAction('profileOrders/disconnect');

export const profileOrdersSlice = createSlice({
  name: 'profileOrders',
  initialState,
  reducers: {
    profileOrdersConnecting: (state) => {
      state.status = 'connecting';
      state.isLoaded = false;
      state.error = null;
    },
    profileOrdersOpen: (state) => {
      state.status = 'online';
    },
    profileOrdersClose: (state) => {
      state.status = 'offline';
    },
    profileOrdersError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    profileOrdersMessage: (state, action: PayloadAction<TOrdersSocketMessage>) => {
      const { success, message, orders } = action.payload;

      if (!success || !Array.isArray(orders)) {
        state.error = message ?? 'Не удалось получить историю заказов';
        return;
      }

      state.orders = orders.filter(isValidOrder);
      state.isLoaded = true;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(profileOrdersDisconnect, () => initialState);
  },
  selectors: {
    selectProfileOrders: (state) => state.orders,
    selectProfileOrdersIsLoaded: (state) => state.isLoaded,
    selectProfileOrdersError: (state) => state.error,
  },
});

export const {
  profileOrdersConnecting,
  profileOrdersOpen,
  profileOrdersClose,
  profileOrdersError,
  profileOrdersMessage,
} = profileOrdersSlice.actions;

export const {
  selectProfileOrders,
  selectProfileOrdersIsLoaded,
  selectProfileOrdersError,
} = profileOrdersSlice.selectors;
