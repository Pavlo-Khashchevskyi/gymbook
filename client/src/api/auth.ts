export type Role = 'admin' | 'trainer' | 'client';
export const TOKEN_KEY = 'token-gymbook';

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    role: Role;
  };
}

export const INVITE_MANAGER_ROLES: Role[] = ['trainer', 'admin'];

export async function login(
  email: string,
  password: string,
): Promise<LoginResponse> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message ?? 'Server is unavailable, try again later');
  }

  return data;
}

export type MeResponse = LoginResponse['user'];

export async function getMe(
  token: string,
  signal: AbortSignal,
): Promise<MeResponse> {
  const res = await fetch('/api/auth/me', {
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

export interface RegisterData {
  token: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export async function register(
  registerData: RegisterData,
): Promise<MeResponse & { firstName: string; lastName: string }> {
  const { token, email, password, firstName, lastName } = registerData;
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      token,
      email,
      password,
      firstName,
      lastName,
    }),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message ?? 'Server is unavailable, try again later');
  }

  return data;
}
