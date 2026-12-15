import { useMemo } from 'react';

import { useDisplayableOrders } from '@hooks/use-displayable-orders';
import {
  selectFeedOrders,
  selectFeedTotal,
  selectFeedTotalToday,
} from '@services/feed/feed-slice';
import { useAppSelector } from '@services/hooks';
import { FEED_STATS_ORDERS_LIMIT } from '@utils/constants';
import { formatOrderNumber } from '@utils/format-order-number';

import styles from './feed-stats.module.css';

export const FeedStats = (): React.JSX.Element => {
  const feedOrders = useAppSelector(selectFeedOrders);
  const orders = useDisplayableOrders(feedOrders);
  const total = useAppSelector(selectFeedTotal);
  const totalToday = useAppSelector(selectFeedTotalToday);

  const boards = useMemo(() => {
    const doneNumbers = orders
      .filter((order) => order.status === 'done')
      .slice(0, FEED_STATS_ORDERS_LIMIT)
      .map((order) => order.number);

    const inProgressNumbers = orders
      .filter((order) => order.status !== 'done')
      .slice(0, FEED_STATS_ORDERS_LIMIT)
      .map((order) => order.number);

    return [
      { title: 'Готовы:', numbers: doneNumbers, extraClass: styles.done },
      { title: 'В работе:', numbers: inProgressNumbers, extraClass: '' },
    ];
  }, [orders]);

  return (
    <section className={`${styles.stats} custom-scroll`}>
      <div className={styles.boards}>
        {boards.map((board) => (
          <div key={board.title} className={styles.board}>
            <h2 className="text text_type_main-medium">{board.title}</h2>

            <ul className={`${styles.numbers} mt-6`}>
              {board.numbers.map((orderNumber) => (
                <li
                  key={orderNumber}
                  className={`${board.extraClass} text text_type_digits-default`}
                >
                  {formatOrderNumber(orderNumber)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="text text_type_main-medium mt-15">Выполнено за все время:</h2>
      <p className={`${styles.total} text text_type_digits-large`}>{total}</p>

      <h2 className="text text_type_main-medium mt-15">Выполнено за сегодня:</h2>
      <p className={`${styles.total} text text_type_digits-large`}>{totalToday}</p>
    </section>
  );
};
