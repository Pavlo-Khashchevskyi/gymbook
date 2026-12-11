import { Link } from 'react-router';
import { useAuth } from '../auth/useAuth';
import { useEffect, useState } from 'react';
import { createInvite, getInvites, type Invite } from '../api/invites';
import { Button } from '../components/ui/Button';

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
  const [copiedId, setCopiedId] = useState<string | null>(null);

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

  async function handleCopy(invite: Invite) {
    const link = window.location.origin + '/register?token=' + invite.token;

    try {
      await navigator.clipboard.writeText(link);

      setCopiedId(invite._id);

      setTimeout(() => {
        setCopiedId((current) => (current === invite._id ? null : current));
      }, 2000);
    } catch (err) {
      console.error('Failed to copy invite link:', err);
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

      <Button
        type="button"
        variant="secondary"
        className="mt-4 block"
        onClick={handleCreate}
        disabled={isCreating}
      >
        {isCreating ? 'Creating...' : 'Create invite'}
      </Button>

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
            {invites.map((invite) => {
              const status = getInviteStatus(invite);

              return (
                <li key={invite._id}>
                  <p>Role: {invite.role}</p>
                  <p>Status: {status}</p>
                  <p>
                    Expires: {new Date(invite.expiresAt).toLocaleDateString()}
                  </p>
                  {status === 'Active' && (
                    <Button
                      type="button"
                      variant="secondary"
                      className="mt-2"
                      onClick={() => handleCopy(invite)}
                    >
                      {copiedId === invite._id ? 'Copied!' : 'Copy link'}
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
