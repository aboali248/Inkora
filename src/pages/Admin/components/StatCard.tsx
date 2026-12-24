import type { ReactNode } from 'react';

export function StatCard({ label, value, icon, hint }: { label: string; value: string; icon: ReactNode; hint?: string }) {
  return (
    <div className="panel rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-medium text-muted">{label}</span>
        <span className="grid size-10 place-items-center rounded-xl bg-primary/12 text-primary">{icon}</span>
      </div>
      <p className="text-3xl font-extrabold tabular-nums">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}
