import type { Role } from './auth';

export interface Invite {
  _id: string;
  role: Role;
  token: string;
  expiresAt: string;
  createdAt: string;
  usedAt: string | null;
}

export async function getInvites(
  token: string,
  signal: AbortSignal,
): Promise<Invite[]> {
  const res = await fetch('/api/invites', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    signal,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message ?? 'Server is unavailable, try again later');
  }

  return data;
}

export async function createInvite(token: string): Promise<Invite> {
  const res = await fetch('/api/invites', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ role: 'client' }),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message ?? 'Server is unavailable, try again later');
  }

  return data;
}
