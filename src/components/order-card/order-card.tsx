import {
  CurrencyIcon,
  FormattedDate,
} from '@krgaa/react-developer-burger-ui-components';
import { Link, useLocation } from 'react-router-dom';

import { IngredientIcon } from '@components/ingredient-icon/ingredient-icon';
import { OrderStatus } from '@components/order-status/order-status';
import { useOrderIngredients } from '@hooks/use-order-ingredients';
import { ORDER_CARD_INGREDIENTS_LIMIT } from '@utils/constants';
import { formatOrderNumber } from '@utils/format-order-number';

import type { TOrder } from '@utils/types';

import styles from './order-card.module.css';

type TOrderCardProps = {
  order: TOrder;
  basePath: string;
  isStatusVisible?: boolean;
};

export const OrderCard = ({
  order,
  basePath,
  isStatusVisible = false,
}: TOrderCardProps): React.JSX.Element => {
  const location = useLocation();
  const { orderIngredients, totalPrice } = useOrderIngredients(order.ingredients);

  const visibleIngredients = orderIngredients.slice(0, ORDER_CARD_INGREDIENTS_LIMIT);
  const hiddenCount = orderIngredients.length - visibleIngredients.length;

  return (
    <Link
      className={`${styles.card} p-6`}
      to={`${basePath}/${order._id}`}
      state={{ background: location }}
    >
      <div className={styles.header}>
        <p className="text text_type_digits-default">
          #{formatOrderNumber(order.number)}
        </p>

        <FormattedDate
          className="text text_type_main-default text_color_inactive"
          date={new Date(order.createdAt)}
        />
      </div>

      <h2 className="text text_type_main-medium mt-6">{order.name}</h2>

      {isStatusVisible && <OrderStatus status={order.status} extraClass="mt-2" />}

      <div className={`${styles.footer} mt-6`}>
        <ul className={styles.ingredients}>
          {visibleIngredients.map(({ ingredient }, index) => (
            <li
              key={ingredient._id}
              className={styles.ingredient}
              style={{ zIndex: visibleIngredients.length - index }}
            >
              <IngredientIcon
                ingredient={ingredient}
                hiddenCount={index === visibleIngredients.length - 1 ? hiddenCount : 0}
              />
            </li>
          ))}
        </ul>

        <p className={`${styles.price} text text_type_digits-default`}>
          {totalPrice}
          <CurrencyIcon type="primary" />
        </p>
      </div>
    </Link>
  );
};
