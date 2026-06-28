import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthLayout } from './layouts/AuthLayout/AuthLayout';
import { LoginPage } from './features/auth/pages/LoginPage';
import { DashboardPage } from './features/dashboard/pages/DashboardPage';

// Route guard wrapper for pages that require authentication (Dashboard)
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = localStorage.getItem('gps_tms_token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

// Route wrapper for pages that are only accessible when logged out (Login)
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = localStorage.getItem('gps_tms_token');
  if (token) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
};

function AppContent() {
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    navigate('/dashboard');
  };

  const handleLogout = () => {
    // Clear credentials on logout
    localStorage.removeItem('gps_tms_token');
    localStorage.removeItem('gps_tms_username');
    localStorage.removeItem('gps_tms_fullname');
    localStorage.removeItem('gps_tms_email');
    localStorage.removeItem('gps_tms_phone');
    navigate('/login');
  };

  return (
    <Routes>
      {/* Login Page Route */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <AuthLayout>
              <LoginPage onLoginSuccess={handleLoginSuccess} />
            </AuthLayout>
          </PublicRoute>
        }
      />

      {/* Dashboard Page Route */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />

      {/* Wildcard / Fallback redirect logic */}
      <Route
        path="*"
        element={
          localStorage.getItem('gps_tms_token') ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
