import { TEST_ORDER } from '@/test/test-data';
import { describe, expect, it } from 'vitest';

import {
  profileOrdersClose,
  profileOrdersConnecting,
  profileOrdersDisconnect,
  profileOrdersError,
  profileOrdersMessage,
  profileOrdersOpen,
  profileOrdersSlice,
} from '@services/profile-orders/profile-orders-slice';

const reducer = profileOrdersSlice.reducer;

const initialState = {
  orders: [],
  status: 'offline' as const,
  isLoaded: false,
  error: null,
};

const loadedState = {
  orders: [TEST_ORDER],
  status: 'online' as const,
  isLoaded: true,
  error: null,
};

describe('profileOrdersSlice', () => {
  it('returns initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('sets connecting status and resets loaded flag and error on profileOrdersConnecting', () => {
    const state = { ...loadedState, error: 'Error' };

    expect(reducer(state, profileOrdersConnecting())).toEqual({
      ...loadedState,
      status: 'connecting',
      isLoaded: false,
      error: null,
    });
  });

  it('sets online status on profileOrdersOpen', () => {
    expect(
      reducer({ ...initialState, status: 'connecting' }, profileOrdersOpen()).status
    ).toBe('online');
  });

  it('sets offline status and keeps orders on profileOrdersClose', () => {
    expect(reducer(loadedState, profileOrdersClose())).toEqual({
      ...loadedState,
      status: 'offline',
    });
  });

  it('saves error on profileOrdersError', () => {
    expect(reducer(loadedState, profileOrdersError('Token refresh failed')).error).toBe(
      'Token refresh failed'
    );
  });

  it('replaces whole history and drops invalid orders', () => {
    const newOrder = {
      ...TEST_ORDER,
      _id: 'new-order-id',
      number: 2777,
      status: 'pending',
    };
    const action = profileOrdersMessage({
      success: true,
      orders: [newOrder, { ...TEST_ORDER, number: -1 }],
    });

    expect(reducer({ ...loadedState, error: 'Error' }, action)).toEqual({
      ...loadedState,
      orders: [newOrder],
    });
  });

  it('saves server message on success: false', () => {
    const action = profileOrdersMessage({
      success: false,
      message: 'Invalid or missing token',
    });

    expect(reducer(loadedState, action)).toEqual({
      ...loadedState,
      error: 'Invalid or missing token',
    });
  });

  it('sets default error when orders is not an array', () => {
    const action = profileOrdersMessage({ success: true });

    expect(reducer(initialState, action).error).toBe(
      'Не удалось получить историю заказов'
    );
  });

  it('resets history on profileOrdersDisconnect', () => {
    expect(reducer(loadedState, profileOrdersDisconnect())).toEqual(initialState);
  });
});
