import type { TIngredient } from '@utils/types';

import styles from './ingredient-icon.module.css';

type TIngredientIconProps = {
  ingredient: TIngredient;
  hiddenCount?: number;
};

export const IngredientIcon = ({
  ingredient,
  hiddenCount = 0,
}: TIngredientIconProps): React.JSX.Element => {
  return (
    <div className={styles.icon}>
      <img
        className={styles.image}
        src={ingredient.image_mobile}
        alt={ingredient.name}
        width={112}
        height={56}
      />

      {hiddenCount > 0 && (
        <span className={`${styles.hidden} text text_type_main-default`}>
          +{hiddenCount}
        </span>
      )}
    </div>
  );
};
