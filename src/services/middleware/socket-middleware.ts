import { refreshTokens } from '@utils/api';
import { INVALID_TOKEN_MESSAGE, SOCKET_RECONNECT_DELAY } from '@utils/constants';
import { getAccessToken } from '@utils/local-storage';

import type {
  ActionCreatorWithoutPayload,
  ActionCreatorWithPayload,
  Middleware,
} from '@reduxjs/toolkit';

export type TSocketActions<TMessage> = {
  connect: ActionCreatorWithPayload<string>;
  disconnect: ActionCreatorWithoutPayload;
  onConnecting: ActionCreatorWithoutPayload;
  onOpen: ActionCreatorWithoutPayload;
  onClose: ActionCreatorWithoutPayload;
  onError: ActionCreatorWithPayload<string>;
  onMessage: ActionCreatorWithPayload<TMessage>;
};

type TSocketOptions = {
  withTokenRefresh?: boolean;
};

const isInvalidTokenMessage = (data: unknown): boolean =>
  typeof data === 'object' &&
  data !== null &&
  'message' in data &&
  data.message === INVALID_TOKEN_MESSAGE;

const getUrlWithFreshToken = (url: string): string => {
  const urlWithToken = new URL(url);
  urlWithToken.searchParams.set('token', getAccessToken() ?? '');

  return urlWithToken.toString();
};

export const createSocketMiddleware = <TMessage>(
  {
    connect,
    disconnect,
    onConnecting,
    onOpen,
    onClose,
    onError,
    onMessage,
  }: TSocketActions<TMessage>,
  { withTokenRefresh = false }: TSocketOptions = {}
): Middleware => {
  return (store) => {
    let socket: WebSocket | null = null;
    let connectionId = 0;
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined;

    return (next) => (action) => {
      if (connect.match(action)) {
        clearTimeout(reconnectTimer);
        socket?.close();

        const url = action.payload;
        const currentConnectionId = ++connectionId;
        const isCurrent = (): boolean => currentConnectionId === connectionId;

        socket = new WebSocket(url);
        store.dispatch(onConnecting());

        socket.onopen = (): void => {
          if (isCurrent()) {
            store.dispatch(onOpen());
          }
        };

        socket.onerror = (): void => {
          if (isCurrent()) {
            store.dispatch(onError('Ошибка соединения с сервером'));
          }
        };

        socket.onmessage = (event: MessageEvent<string>): void => {
          if (!isCurrent()) {
            return;
          }

          let data: unknown;

          try {
            data = JSON.parse(event.data);
          } catch {
            store.dispatch(onError('Не удалось прочитать данные с сервера'));
            return;
          }

          if (withTokenRefresh && isInvalidTokenMessage(data)) {
            const refreshConnectionId = ++connectionId;
            socket?.close();
            socket = null;

            refreshTokens()
              .then(() => {
                if (refreshConnectionId === connectionId) {
                  store.dispatch(connect(getUrlWithFreshToken(url)));
                }
              })
              .catch(() => {
                if (refreshConnectionId === connectionId) {
                  store.dispatch(onError('Не удалось обновить авторизацию'));
                }
              });
            return;
          }

          store.dispatch(onMessage(data as TMessage));
        };

        socket.onclose = (): void => {
          if (!isCurrent()) {
            return;
          }

          socket = null;
          store.dispatch(onClose());

          reconnectTimer = setTimeout(() => {
            if (isCurrent()) {
              store.dispatch(
                connect(withTokenRefresh ? getUrlWithFreshToken(url) : url)
              );
            }
          }, SOCKET_RECONNECT_DELAY);
        };
      }

      if (disconnect.match(action)) {
        clearTimeout(reconnectTimer);
        connectionId += 1;
        socket?.close();
        socket = null;
        store.dispatch(onClose());
      }

      return next(action);
    };
  };
};
