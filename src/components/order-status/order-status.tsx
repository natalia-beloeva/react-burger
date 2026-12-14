import { ORDER_STATUS_NAMES } from '@utils/constants';

import type { TOrderStatus } from '@utils/types';

import styles from './order-status.module.css';

type TOrderStatusProps = {
  status: TOrderStatus;
  extraClass?: string;
};

export const OrderStatus = ({
  status,
  extraClass = '',
}: TOrderStatusProps): React.JSX.Element => {
  return (
    <p
      className={`text text_type_main-default ${status === 'done' ? styles.done : ''} ${extraClass}`}
    >
      {ORDER_STATUS_NAMES[status]}
    </p>
  );
};
