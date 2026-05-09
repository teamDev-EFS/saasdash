import { useEffect, useState } from 'react';
import { fetchCustomers, type CustomerRow } from '../lib/api';

type State =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'empty' }
  | { kind: 'ready'; rows: CustomerRow[] };

const PLAN_BADGE: Record<CustomerRow['plan'], string> = {
  free: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  pro: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
  team: 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-100',
  enterprise: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300',
};

const STATUS_BADGE: Record<CustomerRow['status'], string> = {
  active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  trialing: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  past_due: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  canceled: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
};

function formatMrr(cents: number): string {
  return cents === 0 ? '—' : '$' + (cents / 100).toLocaleString();
}

export default function CustomerTable(): JSX.Element {
  const [state, setState] = useState<State>({ kind: 'loading' });

  useEffect(() => {
    let cancelled = false;
    setState({ kind: 'loading' });
    fetchCustomers()
      .then((rows) => {
        if (cancelled) return;
        if (rows.length === 0) {
          setState({ kind: 'empty' });
        } else {
          setState({ kind: 'ready', rows });
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message = err instanceof Error ? err.message : 'Failed to load customers';
        setState({ kind: 'error', message });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Customers</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Live from /v1/me</p>
        </div>
      </div>

      {state.kind === 'loading' && (
        <div className="flex items-center justify-center px-5 py-16 text-sm text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
            Loading customers…
          </div>
        </div>
      )}

      {state.kind === 'error' && (
        <div className="px-5 py-12 text-center">
          <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">
            Couldn't load customers
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{state.message}</p>
        </div>
      )}

      {state.kind === 'empty' && (
        <div className="px-5 py-16 text-center">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            No customers yet
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            New signups will appear here.
          </p>
        </div>
      )}

      {state.kind === 'ready' && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <th className="px-5 py-2">Customer</th>
                <th className="px-3 py-2">Plan</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">MRR</th>
                <th className="px-3 py-2">Joined</th>
              </tr>
            </thead>
            <tbody>
              {state.rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                >
                  <td className="px-5 py-3">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{row.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{row.email}</div>
                  </td>
                  <td className="px-3 py-3">
                    <span className={'rounded-full px-2 py-0.5 text-xs font-semibold capitalize ' + PLAN_BADGE[row.plan]}>
                      {row.plan}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className={'rounded-full px-2 py-0.5 text-xs font-semibold capitalize ' + STATUS_BADGE[row.status]}>
                      {row.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-mono text-slate-700 dark:text-slate-300">
                    {formatMrr(row.mrr)}
                  </td>
                  <td className="px-3 py-3 text-slate-600 dark:text-slate-400">
                    {new Date(row.joinedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
