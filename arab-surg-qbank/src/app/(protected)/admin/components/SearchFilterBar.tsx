export type FilterOption = {
  label: string;
  value: string;
};

export type FilterConfig = {
  name: string;
  label: string;
  options: FilterOption[];
};

type Props = {
  moduleSlug: string;
  search: string;
  filters?: FilterConfig[];
  values?: Record<string, string>;
  pageSize?: number;
};

export default function SearchFilterBar({ moduleSlug, search, filters, values = {}, pageSize = 18 }: Props) {
  return (
    <form method="get" action={`/admin/${moduleSlug}`} className="space-y-4 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-5 shadow-slate-950/10 sm:flex sm:items-center sm:justify-between sm:gap-4">
      <div className="relative flex-1">
        <label className="sr-only" htmlFor="admin-search">
          Search
        </label>
        <input
          id="admin-search"
          name="search"
          defaultValue={search}
          placeholder="Search items, titles, or identifiers..."
          className="w-full rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filters?.map((filter) => (
          <label key={filter.name} className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.35em] text-slate-500">
              {filter.label}
            </span>
            <select
              name={filter.name}
              defaultValue={values[filter.name] ?? ""}
              className="w-full rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            >
              <option value="">All</option>
              {filter.options.map((option) => (
                <option key={option.value} value={option.value} className="bg-slate-950 text-slate-100">
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <input type="hidden" name="pageSize" value={pageSize} />
      <button
        type="submit"
        className="rounded-3xl bg-cyan-500/15 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
      >
        Apply
      </button>
    </form>
  );
}
