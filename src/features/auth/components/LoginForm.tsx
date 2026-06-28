import React, { useState } from 'react';
import { Input } from '../../../components/ui/Input/Input';
import { Checkbox } from '../../../components/ui/Checkbox/Checkbox';
import { Button } from '../../../components/ui/Button/Button';
import styles from './LoginForm.module.css';

interface LoginFormProps {
  onLoginSuccess?: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  
  const [errors, setErrors] = useState<{ username?: string; password?: string; apiError?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  const validate = () => {
    const tempErrors: { username?: string; password?: string } = {};
    let isValid = true;

    if (!username) {
      tempErrors.username = 'Username is required';
      isValid = false;
    }

    if (!password) {
      tempErrors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 4) {
      tempErrors.password = 'Password must be at least 4 characters';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    if (validate()) {
      setIsLoading(true);
      
      // Perform actual POST API login call
      fetch('https://dev-portal.gps.id/backend/seen/public/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      })
        .then((res) => res.json())
        .then((data) => {
          setIsLoading(false);
          if (data.status) {
            setIsSuccess(true);
            
            // Store token and user details in localStorage
            localStorage.setItem('gps_tms_token', data.message.data.token);
            localStorage.setItem('gps_tms_username', data.message.data.username);
            localStorage.setItem('gps_tms_fullname', data.message.data.fullname);
            localStorage.setItem('gps_tms_email', data.message.data.email);
            localStorage.setItem('gps_tms_phone', data.message.data.phone);

            if (onLoginSuccess) {
              onLoginSuccess();
            }
          } else {
            // Display API error message (e.g. "Invalid Credential.")
            setErrors({ apiError: data.message || 'Invalid Credential.' });
            setShake(true);
            setTimeout(() => setShake(false), 500);
          }
        })
        .catch(() => {
          setIsLoading(false);
          setErrors({ apiError: 'Connection error. Please try again.' });
          setShake(true);
          setTimeout(() => setShake(false), 500);
        });
    } else {
      // Trigger error shake animation
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const handleForgetPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    alert('Forgot password feature is currently under construction!');
  };

  const handleCreateAccount = (e: React.MouseEvent) => {
    e.preventDefault();
    alert('Registration feature is currently under construction!');
  };

  const forgetPasswordLink = (
    <a href="#forgot" className={styles.forgetLink} onClick={handleForgetPassword}>
      Forget Password?
    </a>
  );

  return (
    <div className={shake ? styles.shake : ''}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          Login to <span className={styles.primaryText}>GPS.ID TMS</span> Account
        </h1>
        <p className={styles.subtitle}>Please enter your username and password to continue</p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {/* Render API error banner if login fails */}
        {errors.apiError && (
          <div className={styles.apiErrorBanner}>
            <svg
              className={styles.errorIcon}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <span>{errors.apiError}</span>
          </div>
        )}

        <Input
          label="Username:"
          type="text"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="testingpanicbutton"
          error={errors.username}
          disabled={isLoading || isSuccess}
          required
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          error={errors.password}
          extraLabel={forgetPasswordLink}
          disabled={isLoading || isSuccess}
          required
        />

        <Checkbox
          label="Remember Password"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          disabled={isLoading || isSuccess}
        />

        <Button
          type="submit"
          variant="primary"
          disabled={isLoading || isSuccess}
        >
          {isLoading ? 'Signing In...' : isSuccess ? 'Success!' : 'Sign In'}
        </Button>

        <div className={styles.footerText}>
          Don't have an account?{' '}
          <a href="#register" className={styles.footerLink} onClick={handleCreateAccount}>
            Create Account
          </a>
        </div>
      </form>
    </div>
  );
};
