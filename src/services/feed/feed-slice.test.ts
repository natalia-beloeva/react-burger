import { TEST_ORDER } from '@/test/test-data';
import { describe, expect, it } from 'vitest';

import {
  feedClose,
  feedConnecting,
  feedError,
  feedMessage,
  feedOpen,
  feedSlice,
} from '@services/feed/feed-slice';

const reducer = feedSlice.reducer;

const initialState = {
  orders: [],
  total: 0,
  totalToday: 0,
  status: 'offline' as const,
  isLoaded: false,
  error: null,
};

const loadedState = {
  orders: [TEST_ORDER],
  total: 100,
  totalToday: 5,
  status: 'online' as const,
  isLoaded: true,
  error: null,
};

describe('feedSlice', () => {
  it('returns initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('sets connecting status and resets loaded flag and error on feedConnecting', () => {
    const state = { ...loadedState, error: 'Error' };

    expect(reducer(state, feedConnecting())).toEqual({
      ...loadedState,
      status: 'connecting',
      isLoaded: false,
      error: null,
    });
  });

  it('sets online status on feedOpen', () => {
    expect(reducer({ ...initialState, status: 'connecting' }, feedOpen()).status).toBe(
      'online'
    );
  });

  it('sets offline status and keeps orders on feedClose', () => {
    expect(reducer(loadedState, feedClose())).toEqual({
      ...loadedState,
      status: 'offline',
    });
  });

  it('saves error on feedError', () => {
    expect(reducer(loadedState, feedError('Connection error')).error).toBe(
      'Connection error'
    );
  });

  it('replaces whole feed and drops invalid orders on feedMessage', () => {
    const newOrder = { ...TEST_ORDER, _id: 'new-order-id', number: 2777 };
    const action = feedMessage({
      success: true,
      orders: [newOrder, null, { ...TEST_ORDER, status: 'cooking' }],
      total: 101,
      totalToday: 6,
    });

    expect(reducer({ ...loadedState, error: 'Error' }, action)).toEqual({
      ...loadedState,
      orders: [newOrder],
      total: 101,
      totalToday: 6,
    });
  });

  it('saves server message and keeps orders on success: false', () => {
    const action = feedMessage({ success: false, message: 'Server unavailable' });

    expect(reducer(loadedState, action)).toEqual({
      ...loadedState,
      error: 'Server unavailable',
    });
  });

  it('sets default error when orders is not an array', () => {
    const action = feedMessage({ success: true, orders: 'not-an-array' });

    expect(reducer(initialState, action)).toEqual({
      ...initialState,
      error: 'Не удалось получить ленту заказов',
    });
  });
});
