import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';

import { ErrorMessage } from '@components/error-message/error-message';
import { FeedStats } from '@components/feed-stats/feed-stats';
import { OrdersList } from '@components/orders-list/orders-list';
import {
  feedConnect,
  feedDisconnect,
  selectFeedError,
  selectFeedOrders,
  selectFeedStatus,
} from '@services/feed/feed-slice';
import { useAppDispatch, useAppSelector } from '@services/hooks';
import { FEED_SOCKET_URL } from '@utils/constants';

import styles from './feed-page.module.css';

export const FeedPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const orders = useAppSelector(selectFeedOrders);
  const status = useAppSelector(selectFeedStatus);
  const error = useAppSelector(selectFeedError);

  useEffect(() => {
    dispatch(feedConnect(FEED_SOCKET_URL));

    return (): void => {
      dispatch(feedDisconnect());
    };
  }, [dispatch]);

  const hasOrders = orders.length > 0;

  return (
    <main className={`${styles.page} pl-5 pr-5`}>
      <h1 className="text text_type_main-large mt-10 mb-5">Лента заказов</h1>

      {!hasOrders && error && (
        <ErrorMessage
          title="Не удалось загрузить ленту заказов"
          details={`Попробуйте обновить страницу. Причина: ${error}`}
        />
      )}

      {!hasOrders && !error && status !== 'online' && <Preloader />}

      {!hasOrders && !error && status === 'online' && (
        <p className="text text_type_main-medium text_color_inactive">
          Пока нет ни одного заказа
        </p>
      )}

      {hasOrders && (
        <div className={styles.content}>
          <section className={styles.orders}>
            <OrdersList orders={orders} basePath="/feed" />
          </section>

          <FeedStats />
        </div>
      )}
    </main>
  );
};
