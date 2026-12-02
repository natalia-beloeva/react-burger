import {
  Button,
  EmailInput,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '@services/hooks';
import {
  selectUser,
  selectUserLoading,
  updateUserData,
} from '@services/user/user-slice';

import styles from './profile-form.module.css';

export const ProfileForm = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const isLoading = useAppSelector(selectUserLoading);

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [password, setPassword] = useState('');

  const isChanged =
    name !== (user?.name ?? '') || email !== (user?.email ?? '') || password !== '';

  const handleCancel = (): void => {
    setName(user?.name ?? '');
    setEmail(user?.email ?? '');
    setPassword('');
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    try {
      const updatedUser = await dispatch(
        updateUserData({ name, email, password })
      ).unwrap();

      setName(updatedUser.name);
      setEmail(updatedUser.email);
      setPassword('');
    } catch {
      return;
    }
  };

  return (
    <form className={styles.form} onSubmit={(event) => void handleSubmit(event)}>
      <Input
        type="text"
        placeholder="Имя"
        name="name"
        icon="EditIcon"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <EmailInput
        placeholder="Логин"
        name="email"
        isIcon={true}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <PasswordInput
        placeholder="Пароль"
        name="password"
        icon="EditIcon"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      {isChanged && (
        <div className={styles.buttons}>
          <Button
            type="secondary"
            size="medium"
            htmlType="button"
            onClick={handleCancel}
          >
            Отмена
          </Button>
          <Button type="primary" size="medium" htmlType="submit" disabled={isLoading}>
            Сохранить
          </Button>
        </div>
      )}
    </form>
  );
};
