import DashboardShell from "../../components/DashboardShell";

export default function NotesPage() {
  return (
    <DashboardShell
      title="Notes"
      description="Save and organize your surgical notes, high-yield pearls, and clinical pointers for efficient review."
    >
      <section className="space-y-6">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Note taking</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Personal study notes</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Jot down memorable concepts, surgical pearls, and exam strategies in one organized workspace.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Clinical tips</p>
            <h3 className="mt-4 text-xl font-semibold text-white">Saved highlights</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">Keep your most important exam points accessible anytime.</p>
          </article>
          <article className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Review mode</p>
            <h3 className="mt-4 text-xl font-semibold text-white">Flashcard export</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">Convert notes into review-ready flashcards instantly.</p>
          </article>
        </div>
      </section>
    </DashboardShell>
  );
}
