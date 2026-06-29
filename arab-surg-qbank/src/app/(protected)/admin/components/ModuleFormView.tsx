"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { ModuleConfig } from "@/lib/moduleConfig";
import { getModuleItemById, saveModuleItem } from "@/lib/cmsService";
import EntityForm, { type EntityFormValues } from "./EntityForm";

type Props = {
  moduleSlug: string;
  config: ModuleConfig;
  itemId?: string;
};

export default function ModuleFormView({ moduleSlug, config, itemId }: Props) {
  const router = useRouter();
  const [initialValues, setInitialValues] = useState<EntityFormValues>({});
  const [loading, setLoading] = useState(Boolean(itemId));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!itemId) {
      return;
    }

    const loadedItemId = itemId;
    let isMounted = true;

    async function loadItem() {
      setLoading(true);
      try {
        const data = await getModuleItemById(config.collection, loadedItemId);
        if (!isMounted) return;
        if (!data) {
          setError("Item not found.");
        } else {
          setInitialValues(data as EntityFormValues);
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

  const handleSubmit = async (values: EntityFormValues) => {
    const payload = itemId ? { ...values, id: itemId } : values;
    await saveModuleItem(config.collection, payload as Record<string, unknown> & { id?: string });
    router.push(`/admin/${moduleSlug}`);
  };

  if (loading) {
    return <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 text-center text-slate-400">Loading…</div>;
  }

  if (error) {
    return (
      <div className="rounded-[2rem] border border-rose-500 bg-rose-500/10 p-8 text-center text-rose-300">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <EntityForm
      title={itemId ? `Edit ${config.singular}` : `Create ${config.singular}`}
      description={config.description}
      fields={config.fields}
      initialValues={initialValues}
      submitLabel={itemId ? "Save changes" : "Create"}
      onSubmit={handleSubmit}
    />
  );
}
