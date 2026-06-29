import DashboardShell from "../../components/DashboardShell";

export default function ProgressPage() {
  return (
    <DashboardShell
      title="Progress"
      description="Track your study progress, completion rates, and performance metrics across every module."
    >
      <section className="space-y-6">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Study metrics</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Completion dashboard</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Review your study streak, category mastery, and question performance with easy-to-read progress cards.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Streak</p>
            <h3 className="mt-4 text-xl font-semibold text-white">12 days</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">Maintain consistency to maximize recall and exam readiness.</p>
          </article>
          <article className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Mastery</p>
            <h3 className="mt-4 text-xl font-semibold text-white">88%</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">Your current overall accuracy across all practice sessions.</p>
          </article>
        </div>
      </section>
    </DashboardShell>
  );
}
