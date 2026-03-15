import type { ReactNode } from "react";

type Column<T> = {
  label: string;
  render: (row: T) => ReactNode;
};

export function CrudTable<T>({ title, rows, columns, onEdit, onDelete }: { title: string; rows: T[]; columns: Column<T>[]; onEdit: (row: T) => void; onDelete: (row: T) => void }) {
  return (
    <div className="border border-white/5 bg-[#151515] p-5">
      <h2 className="font-mono text-2xl font-bold text-white">{title}</h2>
      <div className="mt-5 overflow-x-auto">
        <table className="min-w-full text-left text-sm text-[#a5a5a5] font-mono mt-4">
          <thead>
            <tr className="border-b border-white/10 text-white">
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
                  <div className="flex gap-4 font-bold text-xs">
                    <button type="button" onClick={() => onEdit(row)} className="text-green-500 hover:text-green-400 uppercase tracking-wider">Edit</button>
                    <button type="button" onClick={() => onDelete(row)} className="text-red-500 hover:text-red-400 uppercase tracking-wider">Delete</button>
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
