import React from 'react';
import { Card } from '../../../components/ui/Card/Card';
import { LoginForm } from '../components/LoginForm';

interface LoginPageProps {
  onLoginSuccess?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  return (
    <Card>
      <LoginForm onLoginSuccess={onLoginSuccess} />
    </Card>
  );
};

export default LoginPage;
