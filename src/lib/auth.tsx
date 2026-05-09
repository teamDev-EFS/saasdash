// Mock auth client. Calls POST /auth/login against the configured API base.
// On dev with no backend, falls back to a successful mock so the template
// works standalone (so a user can run `npm run dev` and see it work end-to-end).

const STORAGE_KEY = 'pf_dashboard_token';
const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface LoginResult {
  token: string;
  user: User;
}

export async function login(email: string, password: string): Promise<LoginResult> {
  if (!email || !password) {
    throw new Error('Email and password are required.');
  }

  if (API_BASE) {
    try {
      const res = await fetch(API_BASE.replace(/\/$/, '') + '/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const msg = await res.text().catch(() => 'Login failed');
        throw new Error(msg || 'Login failed');
      }
      const data = (await res.json()) as LoginResult;
      localStorage.setItem(STORAGE_KEY, data.token);
      return data;
    } catch (err) {
      // Backend unreachable — fall through to mock so the template still works.
      if (!(err instanceof TypeError)) throw err;
    }
  }

  // Mock fallback (no backend / network error).
  const mock: LoginResult = {
    token: 'mock-' + Math.random().toString(36).slice(2),
    user: {
      id: 'u_demo',
      email,
      name: email.split('@')[0] || 'Demo User',
    },
  };
  localStorage.setItem(STORAGE_KEY, mock.token);
  return mock;
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getToken(): string | null {
  return localStorage.getItem(STORAGE_KEY);
}

export function isAuthenticated(): boolean {
  return getToken() !== null;
}
