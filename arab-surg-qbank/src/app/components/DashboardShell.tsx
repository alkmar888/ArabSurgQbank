import Link from "next/link";
import LogoutButton from "./LogoutButton";
import type { ReactNode } from "react";

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Books", href: "/books" },
  { label: "Question Bank", href: "/qbank" },
  { label: "Mock Exams", href: "/mock-exams" },
  { label: "Flashcards", href: "/flashcards" },
  { label: "Progress", href: "/progress" },
  { label: "Notes", href: "/notes" },
  { label: "Profile", href: "/profile" },
  { label: "Admin Panel", href: "/admin" },
];

interface DashboardShellProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function DashboardShell({ title, description, children }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-[#040a15] text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-6 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/40 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-2xl font-semibold text-cyan-300 ring-1 ring-cyan-500/20">
                A
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">ArabSurgQBank</p>
                <h1 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h1>
              </div>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-slate-400">{description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {navItems.slice(0, 5).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-slate-800 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-cyan-500 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <LogoutButton />
          </div>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-3xl border border-slate-800 bg-slate-950/80 p-6 text-slate-300 transition hover:-translate-y-1 hover:border-cyan-500/50 hover:bg-slate-900/90"
            >
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">{item.label}</p>
              <p className="mt-4 text-xl font-semibold text-white">Open {item.label}</p>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Explore the {item.label.toLowerCase()} module and stay ahead in your exam preparation.
              </p>
            </Link>
          ))}
        </section>

        <main className="mt-10">{children}</main>
      </div>
    </div>
  );
}
