"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ModuleConfig } from "@/lib/moduleConfig";
import { getModuleItemById, restoreQuestion, hardDeleteQuestion } from "@/lib/cmsService";

type Props = {
  moduleSlug: string;
  config: ModuleConfig;
  itemId: string;
};

export default function ModuleDetailView({ moduleSlug, config, itemId }: Props) {
  const router = useRouter();
  const [item, setItem] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadItem() {
      setLoading(true);
      try {
        const data = await getModuleItemById(config.collection, itemId);
        if (!isMounted) return;
        if (!data) {
          setError("Item not found.");
        } else {
          setItem(data as Record<string, unknown>);
        }
      } catch {
        setError("Failed to load item.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadItem();

    return () => {
      isMounted = false;
    };
  }, [config.collection, itemId]);

  const handleRestore = async () => {
    setSaving(true);
    try {
      await restoreQuestion(itemId);
      router.push(`/admin/${moduleSlug}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Permanently delete this item? This cannot be undone.")) return;
    setSaving(true);
    try {
      await hardDeleteQuestion(itemId);
      router.push(`/admin/${moduleSlug}`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 text-center text-slate-400">Loading item…</div>;
  }

  if (error || !item) {
    return (
      <div className="rounded-[2rem] border border-rose-500 bg-rose-500/10 p-8 text-center text-rose-300">
        <p>{error ?? "Item not available."}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-xl shadow-slate-950/20 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">{config.title}</p>
          <h1 className="text-3xl font-semibold text-white">{config.singular} details</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/admin/${moduleSlug}/${itemId}/edit`}
            className="rounded-3xl border border-slate-800 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-500 hover:text-cyan-100"
          >
            Edit
          </Link>
          {moduleSlug === "trash" ? (
            <>
              <button
                type="button"
                disabled={saving}
                onClick={handleRestore}
                className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-50"
              >
                {saving ? "Restoring…" : "Restore"}
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleDelete}
                className="rounded-3xl border border-rose-500 bg-rose-500/10 px-5 py-3 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/20 disabled:opacity-50"
              >
                {saving ? "Deleting…" : "Delete permanently"}
              </button>
            </>
          ) : null}
        </div>
      </div>

      <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-xl shadow-slate-950/20">
        <dl className="grid gap-4 sm:grid-cols-2">
          {Object.entries(item).map(([key, value]) => (
            <div key={key} className="rounded-3xl bg-slate-900/80 p-4">
              <dt className="text-xs uppercase tracking-[0.35em] text-slate-500">{key}</dt>
              <dd className="mt-2 text-sm text-slate-200">{String(value ?? "-")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
