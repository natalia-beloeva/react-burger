import { createAction, createSlice } from '@reduxjs/toolkit';

import type { PayloadAction } from '@reduxjs/toolkit';
import type { TOrder, TOrdersSocketMessage, TSocketStatus } from '@utils/types';

type TFeedState = {
  orders: TOrder[];
  total: number;
  totalToday: number;
  status: TSocketStatus;
  error: string | null;
};

const initialState: TFeedState = {
  orders: [],
  total: 0,
  totalToday: 0,
  status: 'offline',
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

      if (!success || !orders) {
        state.error = message ?? 'Не удалось получить ленту заказов';
        return;
      }

      state.orders = orders;
      state.total = total ?? 0;
      state.totalToday = totalToday ?? 0;
      state.error = null;
    },
  },
  selectors: {
    selectFeedOrders: (state) => state.orders,
    selectFeedTotal: (state) => state.total,
    selectFeedTotalToday: (state) => state.totalToday,
    selectFeedStatus: (state) => state.status,
    selectFeedError: (state) => state.error,
  },
});

export const { feedConnecting, feedOpen, feedClose, feedError, feedMessage } =
  feedSlice.actions;

export const {
  selectFeedOrders,
  selectFeedTotal,
  selectFeedTotalToday,
  selectFeedStatus,
  selectFeedError,
} = feedSlice.selectors;
