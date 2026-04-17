import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from './store/store';
import LoginPage from './features/auth/LoginPage';
import Dashboard from './pages/Dashboard';
import ClientUploadPage from './features/client/ClientUploadPage';
import SectionStaff from './components/SectionStaff';
import SectionReports from './components/SectionReports';
import SectionUpload from './components/SectionUpload';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, role } = useSelector((state: RootState) => state.auth);
  if (!isAuthenticated || role !== 'Admin') {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const AppRouter: React.FC = () => {
  const { isAuthenticated, role } = useSelector((state: RootState) => state.auth);

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated && role === 'Admin' ? <Navigate to="/dashboard/staff" replace /> : <LoginPage />
        }
      />
      <Route path="/client-upload" element={<ClientUploadPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="staff" replace />} />
        <Route path="staff" element={<SectionStaff />} />
        <Route path="reports" element={<SectionReports />} />
        <Route path="upload" element={<SectionUpload />} />
      </Route>
      <Route path="*" element={<Navigate to={isAuthenticated ? '/dashboard/staff' : '/login'} replace />} />
    </Routes>
  );
};

export default AppRouter;
