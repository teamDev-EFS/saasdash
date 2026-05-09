import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import { isAuthenticated } from './lib/auth';
import { applyTheme, getStoredTheme } from './lib/theme';

function ProtectedRoute({ children }: { children: JSX.Element }): JSX.Element {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

export default function App(): JSX.Element {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    applyTheme(getStoredTheme());
    setHydrated(true);
  }, []);

  if (!hydrated) return <></>;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
