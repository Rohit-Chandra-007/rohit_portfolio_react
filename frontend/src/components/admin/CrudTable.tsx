import type { ReactNode } from "react";

type Column<T> = {
  label: string;
  render: (row: T) => ReactNode;
};

export function CrudTable<T>({ title, rows, columns, onEdit, onDelete }: { title: string; rows: T[]; columns: Column<T>[]; onEdit: (row: T) => void; onDelete: (row: T) => void }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-glow">
      <h2 className="font-display text-2xl font-semibold text-white">{title}</h2>
      <div className="mt-5 overflow-x-auto">
        <table className="min-w-full text-left text-sm text-slate-300">
          <thead>
            <tr className="border-b border-white/10 text-slate-400">
              {columns.map((column) => (
                <th key={column.label} className="pb-3 pr-4 font-medium">{column.label}</th>
              ))}
              <th className="pb-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-b border-white/5 align-top">
                {columns.map((column) => (
                  <td key={column.label} className="py-4 pr-4">{column.render(row)}</td>
                ))}
                <td className="py-4">
                  <div className="flex gap-3">
                    <button type="button" onClick={() => onEdit(row)} className="text-aqua">Edit</button>
                    <button type="button" onClick={() => onDelete(row)} className="text-coral">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
