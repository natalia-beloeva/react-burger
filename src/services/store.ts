import { configureStore } from '@reduxjs/toolkit';

import {
  feedClose,
  feedConnect,
  feedConnecting,
  feedDisconnect,
  feedError,
  feedMessage,
  feedOpen,
} from '@services/feed/feed-slice';
import { createSocketMiddleware } from '@services/middleware/socket-middleware';
import {
  profileOrdersClose,
  profileOrdersConnect,
  profileOrdersConnecting,
  profileOrdersDisconnect,
  profileOrdersError,
  profileOrdersMessage,
  profileOrdersOpen,
} from '@services/profile-orders/profile-orders-slice';
import { rootReducer } from '@services/root-reducer';

import type { TOrdersSocketMessage } from '@utils/types';

const feedMiddleware = createSocketMiddleware<TOrdersSocketMessage>({
  connect: feedConnect,
  disconnect: feedDisconnect,
  onConnecting: feedConnecting,
  onOpen: feedOpen,
  onClose: feedClose,
  onError: feedError,
  onMessage: feedMessage,
});

const profileOrdersMiddleware = createSocketMiddleware<TOrdersSocketMessage>(
  {
    connect: profileOrdersConnect,
    disconnect: profileOrdersDisconnect,
    onConnecting: profileOrdersConnecting,
    onOpen: profileOrdersOpen,
    onClose: profileOrdersClose,
    onError: profileOrdersError,
    onMessage: profileOrdersMessage,
  },
  { withTokenRefresh: true }
);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(feedMiddleware, profileOrdersMiddleware),
  devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
