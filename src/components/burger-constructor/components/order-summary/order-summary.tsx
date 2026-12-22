import { Button, CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';
import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { OrderDetails } from '@components/burger-constructor/components/order-summary/components/order-details/order-details';
import { ErrorMessage } from '@components/error-message/error-message';
import { Modal } from '@components/modal/modal';
import {
  selectOrderIngredientIds,
  selectTotalPrice,
} from '@services/burger-constructor/burger-constructor-slice';
import { useAppDispatch, useAppSelector } from '@services/hooks';
import {
  clearOrder,
  selectOrder,
  selectOrderError,
  selectOrderLoading,
} from '@services/order/order-slice';
import { placeOrder } from '@services/order/order-thunks';
import { selectUser } from '@services/user/user-slice';

import styles from './order-summary.module.css';

export const OrderSummary = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useAppSelector(selectUser);

  const totalPrice = useAppSelector(selectTotalPrice);
  const ingredientIds = useAppSelector(selectOrderIngredientIds);

  const order = useAppSelector(selectOrder);
  const isLoading = useAppSelector(selectOrderLoading);
  const error = useAppSelector(selectOrderError);

  const handleOrderClick = useCallback(() => {
    if (!user) {
      void navigate('/login', { state: { from: location } });
      return;
    }

    void dispatch(placeOrder(ingredientIds));
  }, [user, navigate, location, dispatch, ingredientIds]);

  const handleOrderModalClose = useCallback(() => dispatch(clearOrder()), [dispatch]);

  return (
    <>
      <div className={styles.summary}>
        <p
          className={`${styles.total} text text_type_digits-medium`}
          data-testid="total-price"
        >
          {totalPrice}
          <CurrencyIcon type="primary" />
        </p>

        <Button
          type="primary"
          size="large"
          htmlType="button"
          disabled={isLoading || ingredientIds.length === 0}
          onClick={handleOrderClick}
        >
          {isLoading ? 'Оформляем...' : 'Оформить заказ'}
        </Button>
      </div>

      {(order ?? error) && (
        <Modal onClose={handleOrderModalClose}>
          {order ? (
            <OrderDetails order={order} />
          ) : (
            <ErrorMessage
              title="Не удалось оформить заказ"
              details="Попробуйте ещё раз"
            />
          )}
        </Modal>
      )}
    </>
  );
};
