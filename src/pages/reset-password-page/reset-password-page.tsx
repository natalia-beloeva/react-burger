import { Input, PasswordInput } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import { AuthForm } from '@components/auth-form/auth-form';
import { resetPassword } from '@utils/api';
import { hasResetPasswordFlag, removeResetPasswordFlag } from '@utils/local-storage';

export const ResetPasswordPage = (): React.JSX.Element => {
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (): Promise<void> => {
    setError(null);

    try {
      await resetPassword({ password, token });
      removeResetPasswordFlag();
      void navigate('/login');
    } catch (requestError) {
      if (requestError instanceof Error) {
        setError(requestError.message);
      }
    }
  };

  if (!hasResetPasswordFlag()) {
    return <Navigate to="/forgot-password" replace />;
  }

  return (
    <AuthForm
      title="Восстановление пароля"
      submitText="Сохранить"
      links={[{ text: 'Вспомнили пароль?', linkText: 'Войти', to: '/login' }]}
      error={error}
      onSubmit={() => void handleSubmit()}
    >
      <PasswordInput
        placeholder="Введите новый пароль"
        name="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      <Input
        type="text"
        placeholder="Введите код из письма"
        name="token"
        value={token}
        onChange={(event) => setToken(event.target.value)}
      />
    </AuthForm>
  );
};
