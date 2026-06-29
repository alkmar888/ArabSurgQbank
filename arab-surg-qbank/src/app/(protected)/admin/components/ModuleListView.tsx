"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ModuleConfig } from "@/lib/moduleConfig";
import { getModuleItems } from "@/lib/cmsService";
import SearchFilterBar from "./SearchFilterBar";
import EntityTable from "./EntityTable";
import PaginationControls from "./PaginationControls";
import ModuleFormView from "./ModuleFormView";

type Props = {
  moduleSlug: string;
  config: ModuleConfig;
};

export default function ModuleListView({ moduleSlug, config }: Props) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const queryString = useMemo(() => searchParams.toString(), [searchParams]);

  const search = searchParams.get("search") ?? "";
  const pageSize = Number(searchParams.get("pageSize") ?? "18");
  const cursor = searchParams.get("cursor") ?? undefined;
  const page = Number(searchParams.get("page") ?? "1");

  const filterValues = useMemo(() => {
    const filters: Record<string, string> = {};
    config.filters?.forEach((filter) => {
      filters[filter.name] = searchParams.get(filter.name) ?? "";
    });
    return filters;
  }, [queryString, config.filters]);

  const [items, setItems] = useState<unknown[]>([]);
  const [nextCursor, setNextCursor] = useState<string | undefined>(undefined);
  const [hasNext, setHasNext] = useState(false);
  const [loading, setLoading] = useState(config.listColumns.length > 0);

  useEffect(() => {
    if (config.listColumns.length === 0) {
      return;
    }

    let isMounted = true;
    async function loadItems() {
      setLoading(true);
      try {
        const result = await getModuleItems(config.collection, {
          search,
          cursor,
          pageSize,
          filters: filterValues,
        });

        if (!isMounted) return;
        setItems(result.items ?? []);
        setNextCursor(result.nextCursor);
        setHasNext(Boolean(result.nextCursor));
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadItems();

    return () => {
      isMounted = false;
    };
  }, [config.collection, config.listColumns.length, search, cursor, pageSize, filterValues]);

  const onNext = () => {
    if (!nextCursor) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("cursor", nextCursor);
    params.set("page", String(page + 1));
    router.push(`${pathname}?${params.toString()}`);
  };

  const onPrevious = () => {
    // Backward paging is not available for Firestore cursor-based pagination in this view.
  };

  if (config.listColumns.length === 0) {
    return <ModuleFormView moduleSlug={moduleSlug} config={config} />;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-xl shadow-slate-950/20 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">{config.title}</p>
          <h1 className="text-3xl font-semibold text-white">{config.description}</h1>
        </div>
        <Link
          href={`/admin/${moduleSlug}/new`}
          className="inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
        >
          Add {config.singular}
        </Link>
      </div>

      <SearchFilterBar moduleSlug={moduleSlug} search={search} filters={config.filters} values={filterValues} pageSize={pageSize} />

      {loading ? (
        <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 text-center text-slate-400">Loading items…</div>
      ) : (
        <EntityTable items={items} columns={config.listColumns} moduleSlug={moduleSlug} />
      )}

      <PaginationControls prevCursor={undefined} onPrevious={onPrevious} onNext={onNext} page={page} hasNext={hasNext} />
    </div>
  );
}
