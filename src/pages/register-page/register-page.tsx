import {
  EmailInput,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';

import { AuthForm } from '@components/auth-form/auth-form';
import { useAppDispatch } from '@services/hooks';
import { registerUser } from '@services/user/user-slice';

export const RegisterPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (): void => {
    void dispatch(registerUser({ email, password, name }));
  };

  return (
    <AuthForm
      title="Регистрация"
      submitText="Зарегистрироваться"
      links={[{ text: 'Уже зарегистрированы?', linkText: 'Войти', to: '/login' }]}
      onSubmit={handleSubmit}
    >
      <Input
        type="text"
        placeholder="Имя"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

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
