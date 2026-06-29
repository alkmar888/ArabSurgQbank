type Props = {
  prevCursor?: string;
  onPrevious?: () => void;
  onNext?: () => void;
  page: number;
  hasNext: boolean;
};

export default function PaginationControls({ prevCursor, onPrevious, onNext, page, hasNext }: Props) {
  return (
    <div className="flex flex-col gap-3 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-5 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-slate-500">Page</p>
        <p className="mt-1 text-white">{page}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onPrevious}
          disabled={!prevCursor}
          className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-500 hover:text-cyan-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!hasNext}
          className="rounded-3xl border border-slate-800 bg-cyan-500/15 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
