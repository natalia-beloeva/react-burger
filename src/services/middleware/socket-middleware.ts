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

export const createSocketMiddleware = <TMessage>({
  connect,
  disconnect,
  onConnecting,
  onOpen,
  onClose,
  onError,
  onMessage,
}: TSocketActions<TMessage>): Middleware => {
  return (store) => {
    let socket: WebSocket | null = null;

    return (next) => (action) => {
      if (connect.match(action)) {
        socket?.close();

        const currentSocket = new WebSocket(action.payload);
        socket = currentSocket;
        store.dispatch(onConnecting());

        currentSocket.onopen = (): void => {
          if (socket === currentSocket) {
            store.dispatch(onOpen());
          }
        };

        currentSocket.onerror = (): void => {
          if (socket === currentSocket) {
            store.dispatch(onError('Ошибка соединения с сервером'));
          }
        };

        currentSocket.onmessage = (event: MessageEvent<string>): void => {
          if (socket !== currentSocket) {
            return;
          }

          try {
            store.dispatch(onMessage(JSON.parse(event.data) as TMessage));
          } catch {
            store.dispatch(onError('Не удалось прочитать данные с сервера'));
          }
        };

        currentSocket.onclose = (): void => {
          if (socket === currentSocket) {
            socket = null;
            store.dispatch(onClose());
          }
        };
      }

      if (disconnect.match(action)) {
        socket?.close();
        socket = null;
        store.dispatch(onClose());
      }

      return next(action);
    };
  };
};
