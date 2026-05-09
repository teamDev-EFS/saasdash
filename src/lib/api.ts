// Tiny fetch wrapper used by the dashboard data table.
// Hits /v1/me by default; on failure returns mock seed data so the template
// works without a backend.

import { getToken } from './auth';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';

export interface CustomerRow {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'pro' | 'team' | 'enterprise';
  status: 'active' | 'trialing' | 'past_due' | 'canceled';
  mrr: number; // cents
  joinedAt: string; // ISO
}

const MOCK_ROWS: CustomerRow[] = [
  { id: 'c-1', name: 'Aria Patel',     email: 'aria@northwind.io',  plan: 'team',       status: 'active',    mrr: 29900,  joinedAt: '2025-08-12' },
  { id: 'c-2', name: 'Jun Nakamura',   email: 'jun@orbital.dev',    plan: 'pro',        status: 'active',    mrr: 9900,   joinedAt: '2025-09-04' },
  { id: 'c-3', name: 'Leo Martinez',   email: 'leo@solstice.co',    plan: 'enterprise', status: 'active',    mrr: 99900,  joinedAt: '2024-11-22' },
  { id: 'c-4', name: 'Maya Chen',      email: 'maya@helix.co',      plan: 'pro',        status: 'trialing',  mrr: 0,      joinedAt: '2026-04-01' },
  { id: 'c-5', name: 'Sam Okafor',     email: 'sam@parallax.app',   plan: 'team',       status: 'past_due',  mrr: 29900,  joinedAt: '2025-10-17' },
  { id: 'c-6', name: 'Nora Hassan',    email: 'nora@meridian.io',   plan: 'free',       status: 'active',    mrr: 0,      joinedAt: '2025-11-02' },
  { id: 'c-7', name: 'Oscar Ivanov',   email: 'oscar@northwind.io', plan: 'pro',        status: 'canceled',  mrr: 0,      joinedAt: '2025-01-15' },
  { id: 'c-8', name: 'Priya Sharma',   email: 'priya@solstice.co',  plan: 'team',       status: 'active',    mrr: 29900,  joinedAt: '2026-02-01' },
];

export async function fetchCustomers(): Promise<CustomerRow[]> {
  if (!API_BASE) return MOCK_ROWS;

  const token = getToken();
  try {
    const res = await fetch(API_BASE.replace(/\/$/, '') + '/v1/me', {
      headers: token ? { Authorization: 'Bearer ' + token } : undefined,
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    // The endpoint may not return rows in this exact shape — for the demo,
    // we accept either a customers array or fall back to mock data.
    if (Array.isArray((data as { customers?: unknown }).customers)) {
      return (data as { customers: CustomerRow[] }).customers;
    }
    return MOCK_ROWS;
  } catch {
    return MOCK_ROWS;
  }
}
