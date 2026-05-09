import { useNavigate } from 'react-router-dom';
import { logout } from '../lib/auth';
import StatCard from '../components/StatCard';
import CustomerTable from '../components/CustomerTable';
import ThemeToggle from '../components/ThemeToggle';

export default function DashboardPage(): JSX.Element {
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white">
              PF
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">PromptFloe</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">SaaS Console</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Welcome back. Here's a snapshot of the business.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="MRR"        value="$48.2K" delta="12.4% MoM" positive />
          <StatCard label="Customers"  value="1,284"  delta="86 new"    positive />
          <StatCard label="Churn"      value="2.1%"   delta="0.4 pts"   positive={false} />
          <StatCard label="NPS"        value="68"     delta="3 vs last" positive />
        </div>

        <div className="mt-8">
          <CustomerTable />
        </div>
      </main>
    </div>
  );
}
