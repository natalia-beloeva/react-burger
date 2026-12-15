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

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(feedMiddleware),
  devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
