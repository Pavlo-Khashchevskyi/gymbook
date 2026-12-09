import { Link } from 'react-router';
import { useAuth } from '../auth/useAuth';
import { useEffect, useState } from 'react';
import { createInvite, getInvites, type Invite } from '../api/invites';

type InviteStatus = 'Used' | 'Expired' | 'Active';

function getInviteStatus(invite: Invite): InviteStatus {
  if (invite.usedAt !== null) {
    return 'Used';
  }

  if (new Date(invite.expiresAt) < new Date()) {
    return 'Expired';
  }

  return 'Active';
}

export function InvitesPage() {
  const { token } = useAuth();
  const [invites, setInvites] = useState<Invite[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  async function handleCreate() {
    if (!token) return;
    setIsCreating(true);
    setCreateError(null);

    try {
      const newInvite = await createInvite(token);
      setInvites((prev) => [newInvite, ...prev]);
    } catch (err) {
      setCreateError(
        err instanceof Error ? err.message : 'Create invite error',
      );
    } finally {
      setIsCreating(false);
    }
  }

  useEffect(() => {
    if (!token) {
      return;
    }

    const controller = new AbortController();
    getInvites(token, controller.signal)
      .then(setInvites)
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      })
      .finally(() => {
        setIsLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [token]);

  return (
    <div>
      <h1 className="text-2xl font-bold">My invites</h1>
      <Link className="text-sm underline" to="/">
        Home
      </Link>

      <button
        type="button"
        className="mt-4 block rounded border px-3 py-1 disabled:opacity-50"
        onClick={handleCreate}
        disabled={isCreating}
      >
        {isCreating ? 'Creating...' : 'Create invite'}
      </button>
      {createError && <p className="text-red-500">{createError}</p>}

      <div className="mt-4">
        {isLoading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : invites.length === 0 ? (
          <p>No invites yet</p>
        ) : (
          <ul className="space-y-2">
            {invites.map((invite) => (
              <li key={invite._id}>
                <p>Role: {invite.role}</p>
                <p>Status: {getInviteStatus(invite)}</p>
                <p>
                  Expires: {new Date(invite.expiresAt).toLocaleDateString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
