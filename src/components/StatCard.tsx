interface Props {
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
}

export default function StatCard({ label, value, delta, positive = true }: Props): JSX.Element {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </div>
      <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
        {value}
      </div>
      <div
        className={
          'mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ' +
          (positive
            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
            : 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400')
        }
      >
        {positive ? '↑' : '↓'} {delta}
      </div>
    </div>
  );
}
