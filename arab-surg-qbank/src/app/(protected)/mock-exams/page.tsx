import DashboardShell from "../../components/DashboardShell";

export default function MockExamsPage() {
  return (
    <DashboardShell
      title="Mock Exams"
      description="Simulated exam sessions built to mirror the Arab Board General Surgery format with timed review."
    >
      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Exam simulation</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Realistic timing</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Practice under timed conditions with exam-like question pools and section pacing that matches the board experience.
          </p>
        </article>

        <article className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Review insights</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Performance summaries</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Analyze strengths and weaknesses with clear breakdowns of question performance and time management. 
          </p>
        </article>
      </section>
    </DashboardShell>
  );
}
