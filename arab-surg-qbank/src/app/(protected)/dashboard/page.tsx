import DashboardShell from "../../components/DashboardShell";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <DashboardShell
      title="Professional Dashboard"
      description="Central hub for ArabSurgQBank with access to every study module, analytics, and personal settings."
    >
      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
          <div className="rounded-3xl bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Today&apos;s Focus</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Keep your study streak alive</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Review your questions, take a timed mock exam, and revise flashcards to stay ahead of the Arab Board schedule.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Completed</p>
              <p className="mt-4 text-3xl font-semibold text-white">24 tasks</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Upcoming</p>
              <p className="mt-4 text-3xl font-semibold text-white">3 reviews</p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Progress</p>
              <p className="text-sm font-semibold text-white">72%</p>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-72 rounded-full bg-cyan-500" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-inner shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Quick Actions</p>
            <div className="mt-5 grid gap-3">
              <Link href="/books" className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-900/90">
                Open Books
              </Link>
              <Link href="/qbank" className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-900/90">
                Open Question Bank
              </Link>
              <Link href="/mock-exams" className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-900/90">
                Open Mock Exams
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Recent activity</p>
            <ul className="mt-5 space-y-4 text-sm text-slate-400">
              <li className="rounded-3xl bg-slate-950/80 p-4">Reviewed 20 surgery flashcards</li>
              <li className="rounded-3xl bg-slate-950/80 p-4">Completed a mock exam in General Surgery</li>
              <li className="rounded-3xl bg-slate-950/80 p-4">Added a new note to Anatomy review</li>
            </ul>
          </div>
        </div>
      </section>
    </DashboardShell>
  );
}
