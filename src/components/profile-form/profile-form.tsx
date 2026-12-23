import {
  Button,
  EmailInput,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';

import { useForm } from '@hooks/use-form';
import { useAppDispatch, useAppSelector } from '@services/hooks';
import { selectUser, selectUserLoading } from '@services/user/user-slice';
import { updateUserData } from '@services/user/user-thunks';

import styles from './profile-form.module.css';

export const ProfileForm = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const isLoading = useAppSelector(selectUserLoading);

  const initialValues = {
    name: user?.name ?? '',
    email: user?.email ?? '',
    password: '',
  };

  const { values, handleChange, setValues } = useForm(initialValues);

  const isChanged =
    values.name !== initialValues.name ||
    values.email !== initialValues.email ||
    values.password !== initialValues.password;

  const handleCancel = (): void => {
    setValues(initialValues);
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    try {
      const updatedUser = await dispatch(updateUserData(values)).unwrap();

      setValues({ name: updatedUser.name, email: updatedUser.email, password: '' });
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
        value={values.name}
        onChange={handleChange}
      />

      <EmailInput
        placeholder="Логин"
        name="email"
        isIcon={true}
        value={values.email}
        onChange={handleChange}
      />

      <PasswordInput
        placeholder="Пароль"
        name="password"
        icon="EditIcon"
        value={values.password}
        onChange={handleChange}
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
