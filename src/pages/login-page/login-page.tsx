import { EmailInput, PasswordInput } from '@krgaa/react-developer-burger-ui-components';
import { useEffect, useState } from 'react';

import { AuthForm } from '@components/auth-form/auth-form';
import { useAppDispatch, useAppSelector } from '@services/hooks';
import { clearUserError, loginUser, selectUserError } from '@services/user/user-slice';

export const LoginPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();

  const error = useAppSelector(selectUserError);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    return (): void => {
      dispatch(clearUserError());
    };
  }, [dispatch]);

  const handleSubmit = (): void => {
    void dispatch(loginUser({ email, password }));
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
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <PasswordInput
        placeholder="Пароль"
        name="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
    </AuthForm>
  );
};
