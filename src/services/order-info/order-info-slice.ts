import { createSlice } from '@reduxjs/toolkit';

import { fetchOrder } from '@services/order-info/order-info-thunks';

import type { TOrder } from '@utils/types';

type TOrderInfoState = {
  item: TOrder | null;
  isLoading: boolean;
  error: string | null;
};

export const initialState: TOrderInfoState = {
  item: null,
  isLoading: false,
  error: null,
};

export const orderInfoSlice = createSlice({
  name: 'orderInfo',
  initialState,
  reducers: {
    clearOrderInfo: (state) => {
      state.item = null;
      state.isLoading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrder.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.item = action.payload;
      })
      .addCase(fetchOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Ошибка при загрузке заказа';
      });
  },
  selectors: {
    selectOrderInfo: (state) => state.item,
    selectOrderInfoLoading: (state) => state.isLoading,
    selectOrderInfoError: (state) => state.error,
  },
});

export const { clearOrderInfo } = orderInfoSlice.actions;
export const { selectOrderInfo, selectOrderInfoLoading, selectOrderInfoError } =
  orderInfoSlice.selectors;
