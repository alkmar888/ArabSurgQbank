import DashboardShell from "../../components/DashboardShell";

export default function BooksPage() {
  return (
    <DashboardShell
      title="Books"
      description="Curated surgical references and summaries designed for high-yield review and quick exam preparation."
    >
      <section className="grid gap-6 lg:grid-cols-3">
        <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Core library</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Essential texts</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Explore the latest Arab Board-approved surgical textbooks and concise summaries for all major specialties.
          </p>
        </article>

        <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Structured study</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Chapter guides</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Follow step-by-step reading plans and stay focused with recommended chapters tailored for your board timeline.
          </p>
        </article>

        <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Reference notes</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">High-yield takeaways</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Save important surgical pearls and operative principles for rapid review ahead of the exam.
          </p>
        </article>
      </section>
    </DashboardShell>
  );
}
