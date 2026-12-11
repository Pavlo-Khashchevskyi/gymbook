import { Link } from 'react-router';
import { useAuth } from '../auth/useAuth';
import { INVITE_MANAGER_ROLES } from '../api/auth';
import { Button } from './ui/Button';

export function CurrentUser() {
  const { logout, user } = useAuth();

  if (!user) {
    return <p>Loading...</p>;
  }

  return (
    <div className="flex flex-col items-center gap-4 rounded-lg bg-white p-6 shadow">
      <span>
        Logged in as {user.email} ({user.role})
      </span>

      <Button type="button" onClick={logout}>
        Log out
      </Button>

      {INVITE_MANAGER_ROLES.includes(user.role) && (
        <Link className="text-sm underline" to="/invites">
          My invites
        </Link>
      )}
    </div>
  );
}
