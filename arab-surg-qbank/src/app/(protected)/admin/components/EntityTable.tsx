import Link from "next/link";
import type { ListColumn } from "@/lib/moduleConfig";

type Props = {
  items: any[];
  columns: ListColumn[];
  moduleSlug: string;
  idKey?: string;
};

function formatValue(value: any) {
  if (Array.isArray(value)) {
    return value.join(", ");
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof value === "object" && value !== null) {
    return JSON.stringify(value);
  }

  return String(value ?? "-");
}

export default function EntityTable({ items, columns, moduleSlug, idKey = "id" }: Props) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950/90 shadow-xl shadow-slate-950/20">
      <table className="min-w-full divide-y divide-slate-800 text-sm text-slate-200">
        <thead className="bg-slate-950/95 text-left text-xs uppercase tracking-[0.35em] text-slate-500">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className={`px-4 py-3 ${column.width ?? ""}`}>
                {column.label}
              </th>
            ))}
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 bg-slate-900/80">
          {items.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="px-4 py-8 text-center text-slate-500">
                No records found.
              </td>
            </tr>
          ) : (
            items.map((item) => (
              <tr key={item[idKey] ?? JSON.stringify(item)} className="hover:bg-slate-950/70">
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-4 align-top text-slate-200">
                    {column.format ? column.format(item[column.key]) : formatValue(item[column.key])}
                  </td>
                ))}
                <td className="px-4 py-4 text-right">
                  <div className="inline-flex gap-2">
                    <Link
                      href={`/admin/${moduleSlug}/${item[idKey]}`}
                      className="rounded-3xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs font-semibold text-cyan-300 transition hover:border-cyan-500 hover:text-cyan-100"
                    >
                      View
                    </Link>
                    <Link
                      href={`/admin/${moduleSlug}/${item[idKey]}/edit`}
                      className="rounded-3xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-500 hover:text-slate-100"
                    >
                      Edit
                    </Link>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
