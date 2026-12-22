import { TEST_USER } from '@/test/test-data';
import { describe, expect, it } from 'vitest';

import { clearUserError, userSlice } from '@services/user/user-slice';
import {
  checkUserAuth,
  loginUser,
  logoutUser,
  registerUser,
  updateUserData,
} from '@services/user/user-thunks';

const reducer = userSlice.reducer;

const registerData = { ...TEST_USER, password: 'password' };
const loginData = { email: TEST_USER.email, password: 'password' };

const initialState = {
  user: null,
  isAuthChecked: false,
  isLoading: false,
  error: null,
};

const authorizedState = {
  user: TEST_USER,
  isAuthChecked: true,
  isLoading: false,
  error: null,
};

describe('userSlice', () => {
  it('returns initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('clears error on clearUserError', () => {
    expect(reducer({ ...initialState, error: 'Error' }, clearUserError())).toEqual(
      initialState
    );
  });

  it.each([
    ['registerUser', registerUser.pending('request-id', registerData)],
    ['loginUser', loginUser.pending('request-id', loginData)],
    ['logoutUser', logoutUser.pending('request-id')],
    ['updateUserData', updateUserData.pending('request-id', registerData)],
  ])('starts loading and clears error on %s.pending', (_, action) => {
    const state = { ...initialState, error: 'Error' };

    expect(reducer(state, action)).toEqual({ ...initialState, isLoading: true });
  });

  it.each([
    [
      'registerUser',
      registerUser.rejected(new Error('Error'), 'request-id', registerData),
    ],
    ['loginUser', loginUser.rejected(new Error('Error'), 'request-id', loginData)],
    ['logoutUser', logoutUser.rejected(new Error('Error'), 'request-id')],
    [
      'updateUserData',
      updateUserData.rejected(new Error('Error'), 'request-id', registerData),
    ],
  ])('saves error message on %s.rejected', (_, action) => {
    const state = { ...initialState, isLoading: true };

    expect(reducer(state, action)).toEqual({ ...initialState, error: 'Error' });
  });

  it('saves user on registerUser.fulfilled', () => {
    const action = registerUser.fulfilled(TEST_USER, 'request-id', registerData);

    expect(reducer({ ...initialState, isLoading: true }, action)).toEqual({
      ...initialState,
      user: TEST_USER,
    });
  });

  it('saves user on loginUser.fulfilled', () => {
    const action = loginUser.fulfilled(TEST_USER, 'request-id', loginData);

    expect(reducer({ ...initialState, isLoading: true }, action)).toEqual({
      ...initialState,
      user: TEST_USER,
    });
  });

  it('removes user on logoutUser.fulfilled', () => {
    const action = logoutUser.fulfilled(undefined, 'request-id');

    expect(reducer({ ...authorizedState, isLoading: true }, action)).toEqual({
      ...authorizedState,
      user: null,
    });
  });

  it('updates user on updateUserData.fulfilled', () => {
    const updatedUser = { ...TEST_USER, name: 'New name' };
    const action = updateUserData.fulfilled(updatedUser, 'request-id', registerData);

    expect(reducer({ ...authorizedState, isLoading: true }, action)).toEqual({
      ...authorizedState,
      user: updatedUser,
    });
  });

  it('saves user and marks auth as checked on checkUserAuth.fulfilled', () => {
    const action = checkUserAuth.fulfilled(TEST_USER, 'request-id');

    expect(reducer(initialState, action)).toEqual({
      ...initialState,
      user: TEST_USER,
      isAuthChecked: true,
    });
  });

  it('removes user and marks auth as checked on checkUserAuth.rejected', () => {
    const action = checkUserAuth.rejected(new Error('jwt expired'), 'request-id');

    expect(reducer({ ...authorizedState, isAuthChecked: false }, action)).toEqual({
      ...authorizedState,
      user: null,
    });
  });
});
