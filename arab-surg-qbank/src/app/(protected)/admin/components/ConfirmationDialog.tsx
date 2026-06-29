"use client";

type Props = {
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmationDialog({ title, description, confirmLabel = "Delete", cancelLabel = "Cancel", onCancel, onConfirm }: Props) {
  return (
    <div className="rounded-[2rem] border border-slate-800 bg-slate-950/95 p-6 shadow-xl shadow-slate-950/40">
      <div className="space-y-3">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <p className="text-sm leading-6 text-slate-400">{description}</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-2 text-sm text-slate-200 hover:border-slate-600 hover:text-white"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-3xl bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-300 hover:bg-rose-500/30"
        >
          {confirmLabel}
        </button>
      </div>
    </div>
  );
}
