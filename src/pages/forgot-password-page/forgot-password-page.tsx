import { EmailInput } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { AuthForm } from '@components/auth-form/auth-form';
import { useForm } from '@hooks/use-form';
import { forgotPassword } from '@utils/api';
import { setResetPasswordFlag } from '@utils/local-storage';

export const ForgotPasswordPage = (): React.JSX.Element => {
  const navigate = useNavigate();

  const { values, handleChange } = useForm({ email: '' });

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (): Promise<void> => {
    setError(null);

    try {
      await forgotPassword(values.email);
      setResetPasswordFlag();
      void navigate('/reset-password');
    } catch (requestError) {
      if (requestError instanceof Error) {
        setError(requestError.message);
      }
    }
  };

  return (
    <AuthForm
      title="Восстановление пароля"
      submitText="Восстановить"
      links={[{ text: 'Вспомнили пароль?', linkText: 'Войти', to: '/login' }]}
      error={error}
      onSubmit={() => void handleSubmit()}
    >
      <EmailInput
        placeholder="Укажите e-mail"
        name="email"
        value={values.email}
        onChange={handleChange}
      />
    </AuthForm>
  );
};
