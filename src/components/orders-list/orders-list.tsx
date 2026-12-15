import { OrderCard } from '@components/order-card/order-card';
import { useDisplayableOrders } from '@hooks/use-displayable-orders';

import type { TOrder } from '@utils/types';

import styles from './orders-list.module.css';

type TOrdersListProps = {
  orders: TOrder[];
  basePath: string;
  isStatusVisible?: boolean;
};

export const OrdersList = ({
  orders,
  basePath,
  isStatusVisible = false,
}: TOrdersListProps): React.JSX.Element => {
  const displayableOrders = useDisplayableOrders(orders);

  return (
    <ul className={`${styles.list} custom-scroll`}>
      {displayableOrders.map((order) => (
        <li key={order._id}>
          <OrderCard
            order={order}
            basePath={basePath}
            isStatusVisible={isStatusVisible}
          />
        </li>
      ))}
    </ul>
  );
};
