import { OrderInfo } from '@components/order-info/order-info';

import styles from './order-page.module.css';

export const OrderPage = (): React.JSX.Element => {
  return (
    <main className={`${styles.page} pt-30`}>
      <OrderInfo isNumberCentered />
    </main>
  );
};
