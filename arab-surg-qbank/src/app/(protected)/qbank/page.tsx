import DashboardShell from "../../components/DashboardShell";

export default function QBankPage() {
  return (
    <DashboardShell
      title="Question Bank"
      description="Thousands of board-style surgical questions designed to sharpen clinical reasoning and exam pacing."
    >
      <section className="space-y-6">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Practice mode</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Timed question sets</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Dive into realistic exams with adjustable pacing, section-specific drills, and review notes for every answer.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Performance</p>
            <h3 className="mt-4 text-xl font-semibold text-white">Instant analytics</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Track your accuracy, time per question, and weak topics with intelligent analytics.
            </p>
          </article>

          <article className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Review</p>
            <h3 className="mt-4 text-xl font-semibold text-white">Answer explanations</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Get concise, exam-focused explanations that highlight key surgical concepts and decision points.
            </p>
          </article>
        </div>
      </section>
    </DashboardShell>
  );
}
