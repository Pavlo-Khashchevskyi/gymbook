import { Navigate, Route, Routes } from 'react-router';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { InvitesPage } from './pages/InvitesPage';
import { INVITE_MANAGER_ROLES } from './api/auth';

export function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<HomePage />} />
        </Route>
        <Route element={<ProtectedRoute roles={INVITE_MANAGER_ROLES} />}>
          <Route path="/invites" element={<InvitesPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
