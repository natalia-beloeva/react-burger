import { EmailInput, PasswordInput } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';

import { AuthForm } from '@components/auth-form/auth-form';
import { useForm } from '@hooks/use-form';
import { useAppDispatch, useAppSelector } from '@services/hooks';
import { clearUserError, selectUserError } from '@services/user/user-slice';
import { loginUser } from '@services/user/user-thunks';

export const LoginPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();

  const error = useAppSelector(selectUserError);

  const { values, handleChange } = useForm({ email: '', password: '' });

  useEffect(() => {
    return (): void => {
      dispatch(clearUserError());
    };
  }, [dispatch]);

  const handleSubmit = (): void => {
    void dispatch(loginUser(values));
  };

  return (
    <AuthForm
      title="Вход"
      submitText="Войти"
      links={[
        {
          text: 'Вы — новый пользователь?',
          linkText: 'Зарегистрироваться',
          to: '/register',
        },
        {
          text: 'Забыли пароль?',
          linkText: 'Восстановить пароль',
          to: '/forgot-password',
        },
      ]}
      error={error}
      onSubmit={handleSubmit}
    >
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
