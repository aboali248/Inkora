import type { ReactNode } from 'react';

export interface Column {
  key: string;
  header: string;
  className?: string;
}

interface AdminTableProps {
  columns: Column[];
  rows: Array<{ id: string; cells: ReactNode[] }>;
  empty: string;
  caption: string;
}

/** Responsive table: horizontal scroll on small screens so nothing overflows the viewport. */
export function AdminTable({ columns, rows, empty, caption }: AdminTableProps) {
  return (
    <div className="panel overflow-hidden rounded-2xl">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] text-start text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-surface/80 text-xs uppercase tracking-wider text-muted">
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" className={`px-4 py-3 text-start font-semibold ${c.className ?? ''}`}>{c.header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.length === 0 && (
              <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-muted">{empty}</td></tr>
            )}
            {rows.map((row) => (
              <tr key={row.id} className="transition hover:bg-fg/[0.03]">
                {row.cells.map((cell, i) => (
                  <td key={i} className={`px-4 py-3 align-middle ${columns[i]?.className ?? ''}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
