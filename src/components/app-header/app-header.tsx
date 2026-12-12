import {
  BurgerIcon,
  ListIcon,
  Logo,
  ProfileIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { Link, NavLink, useMatch } from 'react-router-dom';

import type { NavLinkRenderProps } from 'react-router-dom';

import styles from './app-header.module.css';

const getLinkClassName = ({ isActive }: Pick<NavLinkRenderProps, 'isActive'>): string =>
  `${styles.link} ${isActive ? styles.link_active : ''}`;

export const AppHeader = (): React.JSX.Element => {
  const isHomePage = useMatch('/') !== null;
  const isIngredientPage = useMatch('/ingredients/:id') !== null;
  const isConstructorActive = isHomePage || isIngredientPage;

  return (
    <header className={styles.header}>
      <nav className={`${styles.menu} p-4`}>
        <div className={styles.menu_part_left}>
          <NavLink
            to="/"
            end
            className={getLinkClassName({ isActive: isConstructorActive })}
          >
            <BurgerIcon type={isConstructorActive ? 'primary' : 'secondary'} />
            <p className="text text_type_main-default ml-2">Конструктор</p>
          </NavLink>

          <NavLink to="/feed" className={(state) => `${getLinkClassName(state)} ml-10`}>
            {({ isActive }) => (
              <>
                <ListIcon type={isActive ? 'primary' : 'secondary'} />
                <p className="text text_type_main-default ml-2">Лента заказов</p>
              </>
            )}
          </NavLink>
        </div>

        <Link to="/" className={styles.logo}>
          <Logo />
        </Link>

        <div className={styles.link_position_last}>
          <NavLink to="/profile" className={getLinkClassName}>
            {({ isActive }) => (
              <>
                <ProfileIcon type={isActive ? 'primary' : 'secondary'} />
                <p className="text text_type_main-default ml-2">Личный кабинет</p>
              </>
            )}
          </NavLink>
        </div>
      </nav>
    </header>
  );
};
