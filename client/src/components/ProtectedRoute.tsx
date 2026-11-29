import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../auth/useAuth';
import type { Role } from '../api/auth';

type ProtectedRouteProps = {
  roles?: Role[];
};

export function ProtectedRoute({ roles }: ProtectedRouteProps) {
  const { token, isLoading, user } = useAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) {
    return <span>Loading...</span>;
  }

  if (roles && user && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
