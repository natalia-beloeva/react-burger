import { useMemo } from 'react';

import { FEED_STATS_ORDERS_LIMIT } from '@utils/constants';
import { formatOrderNumber } from '@utils/format-order-number';

import type { TOrdersFeed } from '@utils/types';

import styles from './feed-stats.module.css';

type TFeedStatsProps = {
  feed: TOrdersFeed;
};

export const FeedStats = ({ feed }: TFeedStatsProps): React.JSX.Element => {
  const boards = useMemo(() => {
    const doneNumbers = feed.orders
      .filter((order) => order.status === 'done')
      .slice(0, FEED_STATS_ORDERS_LIMIT)
      .map((order) => order.number);

    const inProgressNumbers = feed.orders
      .filter((order) => order.status !== 'done')
      .slice(0, FEED_STATS_ORDERS_LIMIT)
      .map((order) => order.number);

    return [
      { title: 'Готовы:', numbers: doneNumbers, extraClass: styles.done },
      { title: 'В работе:', numbers: inProgressNumbers, extraClass: '' },
    ];
  }, [feed.orders]);

  return (
    <section className={styles.stats}>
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
      <p className={`${styles.total} text text_type_digits-large`}>{feed.total}</p>

      <h2 className="text text_type_main-medium mt-15">Выполнено за сегодня:</h2>
      <p className={`${styles.total} text text_type_digits-large`}>{feed.totalToday}</p>
    </section>
  );
};
