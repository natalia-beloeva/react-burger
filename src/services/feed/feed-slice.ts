import { createAction, createSlice } from '@reduxjs/toolkit';

import { isValidOrder } from '@utils/is-valid-order';

import type { PayloadAction } from '@reduxjs/toolkit';
import type { TOrder, TOrdersSocketMessage, TSocketStatus } from '@utils/types';

type TFeedState = {
  orders: TOrder[];
  total: number;
  totalToday: number;
  status: TSocketStatus;
  isLoaded: boolean;
  error: string | null;
};

export const initialState: TFeedState = {
  orders: [],
  total: 0,
  totalToday: 0,
  status: 'offline',
  isLoaded: false,
  error: null,
};

export const feedConnect = createAction<string>('feed/connect');
export const feedDisconnect = createAction('feed/disconnect');

export const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    feedConnecting: (state) => {
      state.status = 'connecting';
      state.isLoaded = false;
      state.error = null;
    },
    feedOpen: (state) => {
      state.status = 'online';
    },
    feedClose: (state) => {
      state.status = 'offline';
    },
    feedError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    feedMessage: (state, action: PayloadAction<TOrdersSocketMessage>) => {
      const { success, message, orders, total, totalToday } = action.payload;

      if (!success || !Array.isArray(orders)) {
        state.error = message ?? 'Не удалось получить ленту заказов';
        return;
      }

      state.orders = orders.filter(isValidOrder);
      state.isLoaded = true;
      state.total = typeof total === 'number' ? total : 0;
      state.totalToday = typeof totalToday === 'number' ? totalToday : 0;
      state.error = null;
    },
  },
  selectors: {
    selectFeedOrders: (state) => state.orders,
    selectFeedTotal: (state) => state.total,
    selectFeedTotalToday: (state) => state.totalToday,
    selectFeedIsLoaded: (state) => state.isLoaded,
    selectFeedError: (state) => state.error,
  },
});

export const { feedConnecting, feedOpen, feedClose, feedError, feedMessage } =
  feedSlice.actions;

export const {
  selectFeedOrders,
  selectFeedTotal,
  selectFeedTotalToday,
  selectFeedIsLoaded,
  selectFeedError,
} = feedSlice.selectors;
