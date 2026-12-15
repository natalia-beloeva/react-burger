import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect, useMemo } from 'react';

import { ErrorMessage } from '@components/error-message/error-message';
import { OrdersList } from '@components/orders-list/orders-list';
import { useAppDispatch, useAppSelector } from '@services/hooks';
import {
  profileOrdersConnect,
  profileOrdersDisconnect,
  selectProfileOrders,
  selectProfileOrdersError,
  selectProfileOrdersStatus,
} from '@services/profile-orders/profile-orders-slice';
import { PROFILE_ORDERS_SOCKET_URL } from '@utils/constants';
import { getAccessToken } from '@utils/local-storage';

import styles from './profile-orders-page.module.css';

export const ProfileOrdersPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const orders = useAppSelector(selectProfileOrders);
  const status = useAppSelector(selectProfileOrdersStatus);
  const error = useAppSelector(selectProfileOrdersError);

  useEffect(() => {
    dispatch(
      profileOrdersConnect(
        `${PROFILE_ORDERS_SOCKET_URL}?token=${getAccessToken() ?? ''}`
      )
    );

    return (): void => {
      dispatch(profileOrdersDisconnect());
    };
  }, [dispatch]);

  const sortedOrders = useMemo(
    () => [...orders].sort((first, second) => second.number - first.number),
    [orders]
  );

  if (orders.length === 0 && error) {
    return (
      <ErrorMessage
        title="Не удалось загрузить историю заказов"
        details={`Попробуйте обновить страницу. Причина: ${error}`}
      />
    );
  }

  if (orders.length === 0 && status !== 'online') {
    return <Preloader />;
  }

  if (orders.length === 0) {
    return (
      <p className="text text_type_main-medium text_color_inactive">
        Вы ещё не сделали ни одного заказа
      </p>
    );
  }

  return (
    <section className={styles.orders}>
      <OrdersList orders={sortedOrders} basePath="/profile/orders" isStatusVisible />
    </section>
  );
};
