import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { ErrorMessage } from '@components/error-message/error-message';
import { OrderInfoContent } from '@components/order-info/components/order-info-content/order-info-content';
import { selectFeedOrders } from '@services/feed/feed-slice';
import { useAppDispatch, useAppSelector } from '@services/hooks';
import { selectIngredientsLoading } from '@services/ingredients/ingredients-slice';
import {
  clearOrderInfo,
  selectOrderInfo,
  selectOrderInfoError,
} from '@services/order-info/order-info-slice';
import { fetchOrder } from '@services/order-info/order-info-thunks';
import { selectProfileOrders } from '@services/profile-orders/profile-orders-slice';

type TOrderInfoProps = {
  isNumberCentered?: boolean;
};

export const OrderInfo = ({
  isNumberCentered = false,
}: TOrderInfoProps): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const { id } = useParams();

  const feedOrders = useAppSelector(selectFeedOrders);
  const profileOrders = useAppSelector(selectProfileOrders);
  const isIngredientsLoading = useAppSelector(selectIngredientsLoading);
  const fetchedOrder = useAppSelector(selectOrderInfo);
  const error = useAppSelector(selectOrderInfoError);

  const orderFromList =
    feedOrders.find((order) => order._id === id) ??
    profileOrders.find((order) => order._id === id);
  const isOrderInList = orderFromList !== undefined;
  const order = orderFromList ?? (fetchedOrder?._id === id ? fetchedOrder : null);

  useEffect(() => {
    if (!id || isOrderInList) {
      return;
    }

    void dispatch(fetchOrder(id));

    return (): void => {
      dispatch(clearOrderInfo());
    };
  }, [dispatch, id, isOrderInList]);

  if (order && !isIngredientsLoading) {
    return <OrderInfoContent order={order} isNumberCentered={isNumberCentered} />;
  }

  if (error) {
    return <ErrorMessage title="Не удалось загрузить заказ" details={error} />;
  }

  return <Preloader />;
};
