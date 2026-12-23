import {
  EmailInput,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';

import { AuthForm } from '@components/auth-form/auth-form';
import { useForm } from '@hooks/use-form';
import { useAppDispatch, useAppSelector } from '@services/hooks';
import { clearUserError, selectUserError } from '@services/user/user-slice';
import { registerUser } from '@services/user/user-thunks';

export const RegisterPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();

  const error = useAppSelector(selectUserError);

  const { values, handleChange } = useForm({ name: '', email: '', password: '' });

  useEffect(() => {
    return (): void => {
      dispatch(clearUserError());
    };
  }, [dispatch]);

  const handleSubmit = (): void => {
    void dispatch(registerUser(values));
  };

  return (
    <AuthForm
      title="Регистрация"
      submitText="Зарегистрироваться"
      links={[{ text: 'Уже зарегистрированы?', linkText: 'Войти', to: '/login' }]}
      error={error}
      onSubmit={handleSubmit}
    >
      <Input
        type="text"
        placeholder="Имя"
        name="name"
        value={values.name}
        onChange={handleChange}
      />

      <EmailInput
        placeholder="E-mail"
        name="email"
        value={values.email}
        onChange={handleChange}
      />

      <PasswordInput
        placeholder="Пароль"
        name="password"
        value={values.password}
        onChange={handleChange}
      />
    </AuthForm>
  );
};
