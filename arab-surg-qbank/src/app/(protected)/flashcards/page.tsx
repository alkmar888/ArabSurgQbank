import DashboardShell from "../../components/DashboardShell";

export default function FlashcardsPage() {
  return (
    <DashboardShell
      title="Flashcards"
      description="High-yield flashcard review for anatomy, pathology, operative steps, and essential surgical pearls."
    >
      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Rapid review</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Fast recall</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Reinforce key surgical ideas with flashcards designed for quick daily review and retention.
          </p>
        </article>

        <article className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Custom sets</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Personalized decks</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Build your own review decks or use curated sets for the most testable surgical topics.
          </p>
        </article>
      </section>
    </DashboardShell>
  );
}
