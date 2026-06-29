"use client";

import { useMemo, useState } from "react";
import type { FieldConfig } from "@/lib/moduleConfig";

export type EntityFormValues = Record<string, any>;

type Props = {
  title: string;
  description: string;
  fields: FieldConfig[];
  initialValues?: EntityFormValues;
  submitLabel?: string;
  onSubmit: (values: EntityFormValues) => Promise<void> | void;
};

export default function EntityForm({ title, description, fields, initialValues = {}, submitLabel = "Save", onSubmit }: Props) {
  const [values, setValues] = useState<EntityFormValues>(initialValues);
  const [saving, setSaving] = useState(false);

  const fieldStates = useMemo(() => fields, [fields]);

  const setValue = (name: string, value: any) => {
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      const normalizedValues = { ...values } as EntityFormValues;

      fieldStates.forEach((field) => {
        if (field.type === "json") {
          const rawValue = normalizedValues[field.name];
          if (typeof rawValue === "string") {
            try {
              normalizedValues[field.name] = JSON.parse(rawValue || "[]");
            } catch {
              normalizedValues[field.name] = [];
            }
          }
        }

        if (field.type === "multiselect") {
          const rawValue = normalizedValues[field.name];
          if (typeof rawValue === "string") {
            normalizedValues[field.name] = rawValue
              .split(",")
              .map((item: string) => item.trim())
              .filter(Boolean);
          }
        }
      });

      await onSubmit(normalizedValues);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">{title}</p>
        <h1 className="text-3xl font-semibold text-white">{description}</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {fieldStates.map((field) => {
          const currentValue = values[field.name] ?? "";
          return (
            <div key={field.name} className="space-y-2">
              <label className="block text-sm font-medium text-slate-200" htmlFor={field.name}>
                {field.label}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  id={field.name}
                  value={currentValue}
                  onChange={(event) => setValue(field.name, event.target.value)}
                  placeholder={field.placeholder}
                  className="min-h-[140px] w-full rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              ) : field.type === "select" ? (
                <select
                  id={field.name}
                  value={currentValue}
                  onChange={(event) => setValue(field.name, event.target.value)}
                  className="w-full rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                >
                  <option value="">Select {field.label}</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : field.type === "multiselect" ? (
                <input
                  id={field.name}
                  value={Array.isArray(currentValue) ? currentValue.join(",") : currentValue}
                  onChange={(event) => setValue(field.name, event.target.value.split(",").map((item) => item.trim()).filter(Boolean))}
                  placeholder={field.placeholder ?? "Comma-separated values"}
                  className="w-full rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              ) : field.type === "json" ? (
                <textarea
                  id={field.name}
                  value={typeof currentValue === "string" ? currentValue : JSON.stringify(currentValue || [], null, 2)}
                  onChange={(event) => setValue(field.name, event.target.value)}
                  placeholder={field.placeholder ?? "JSON array of values"}
                  className="min-h-[140px] w-full rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              ) : (
                <input
                  id={field.name}
                  type={field.type === "number" ? "number" : "text"}
                  value={currentValue}
                  onChange={(event) => setValue(field.name, field.type === "number" ? Number(event.target.value) : event.target.value)}
                  placeholder={field.placeholder}
                  className="w-full rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              )}
              {field.helpText ? <p className="text-xs text-slate-500">{field.helpText}</p> : null}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-50"
        >
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
