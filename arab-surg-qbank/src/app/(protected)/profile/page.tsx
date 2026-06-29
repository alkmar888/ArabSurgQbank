import DashboardShell from "../../components/DashboardShell";

export default function ProfilePage() {
  return (
    <DashboardShell
      title="Profile"
      description="Manage your account settings, study preferences, and personal details in one place."
    >
      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Account</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">User settings</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Update your profile, email preferences, and notification settings with ease.
          </p>
        </article>

        <article className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Security</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Password management</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Keep your account safe with secure login and easy password updates.
          </p>
        </article>
      </section>
    </DashboardShell>
  );
}
