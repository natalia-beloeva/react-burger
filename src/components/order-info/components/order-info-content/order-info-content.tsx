import {
  CurrencyIcon,
  FormattedDate,
} from '@krgaa/react-developer-burger-ui-components';

import { IngredientIcon } from '@components/ingredient-icon/ingredient-icon';
import { OrderStatus } from '@components/order-status/order-status';
import { useOrderIngredients } from '@hooks/use-order-ingredients';
import { formatOrderNumber } from '@utils/format-order-number';

import type { TOrder } from '@utils/types';

import styles from './order-info-content.module.css';

type TOrderInfoContentProps = {
  order: TOrder;
  isNumberCentered?: boolean;
};

export const OrderInfoContent = ({
  order,
  isNumberCentered = false,
}: TOrderInfoContentProps): React.JSX.Element => {
  const { orderIngredients, totalPrice } = useOrderIngredients(order.ingredients);

  return (
    <div className={styles.info}>
      <p
        className={`${isNumberCentered ? styles.number_centered : ''} text text_type_digits-default`}
      >
        #{formatOrderNumber(order.number)}
      </p>

      <h2 className="text text_type_main-medium mt-10">{order.name}</h2>

      <OrderStatus status={order.status} extraClass="mt-3" />

      <h3 className="text text_type_main-medium mt-15">Состав:</h3>

      <ul className={`${styles.ingredients} custom-scroll mt-6`}>
        {orderIngredients.map(({ ingredient, count }) => (
          <li key={ingredient._id} className={styles.ingredient}>
            <IngredientIcon ingredient={ingredient} />

            <p className={`${styles.name} text text_type_main-default`}>
              {ingredient.name}
            </p>

            <p className={`${styles.price} text text_type_digits-default`}>
              {count} x {ingredient.price}
              <CurrencyIcon type="primary" />
            </p>
          </li>
        ))}
      </ul>

      <div className={`${styles.footer} mt-10`}>
        <FormattedDate
          className="text text_type_main-default text_color_inactive"
          date={new Date(order.createdAt)}
        />

        <p className={`${styles.price} text text_type_digits-default`}>
          {totalPrice}
          <CurrencyIcon type="primary" />
        </p>
      </div>
    </div>
  );
};
