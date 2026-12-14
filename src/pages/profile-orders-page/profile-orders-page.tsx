import { OrdersList } from '@components/orders-list/orders-list';
import { MOCK_PROFILE_ORDERS } from '@utils/mock-orders';

import styles from './profile-orders-page.module.css';

export const ProfileOrdersPage = (): React.JSX.Element => {
  return (
    <section className={styles.orders}>
      <OrdersList
        orders={MOCK_PROFILE_ORDERS}
        basePath="/profile/orders"
        isStatusVisible
      />
    </section>
  );
};
