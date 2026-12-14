import { FeedStats } from '@components/feed-stats/feed-stats';
import { OrdersList } from '@components/orders-list/orders-list';
import { MOCK_FEED } from '@utils/mock-orders';

import styles from './feed-page.module.css';

export const FeedPage = (): React.JSX.Element => {
  return (
    <main className={`${styles.page} pl-5 pr-5`}>
      <h1 className="text text_type_main-large mt-10 mb-5">Лента заказов</h1>

      <div className={styles.content}>
        <section className={styles.orders}>
          <OrdersList orders={MOCK_FEED.orders} basePath="/feed" />
        </section>

        <FeedStats feed={MOCK_FEED} />
      </div>
    </main>
  );
};
