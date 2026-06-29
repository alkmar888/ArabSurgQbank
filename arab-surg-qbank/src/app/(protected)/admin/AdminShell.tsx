"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: "M4 6h16M4 12h16M4 18h16" },
  { label: "Question Browser", href: "/admin/question-browser", icon: "M6 9h12M6 13h8M6 17h12" },
  { label: "Add/Edit Question", href: "/admin/add-question", icon: "M12 5v14M5 12l7-7 7 7" },
  { label: "Import Center", href: "/admin/import-center", icon: "M12 5l7 7-7 7-7-7 7-7z" },
  { label: "OCR Import", href: "/admin/ocr-import", icon: "M12 8a4 4 0 100 8 4 4 0 000-8z" },
  { label: "AI Parser", href: "/admin/ai-parser", icon: "M10 21V11M14 21V3" },
  { label: "AI Import", href: "/admin/ai-import", icon: "M12 5l7 7-7 7-7-7 7-7z" },
  { label: "Books", href: "/admin/books", icon: "M4 5h16v14H4z" },
  { label: "Subjects", href: "/admin/subjects", icon: "M12 5l7 7-7 7-7-7 7-7z" },
  { label: "Chapters", href: "/admin/chapters", icon: "M4 6h16M4 12h16M4 18h16" },
  { label: "Topics", href: "/admin/topics", icon: "M4 4h16v16H4z" },
  { label: "Media Library", href: "/admin/media-library", icon: "M4 5h16v14H4z" },
  { label: "Tags", href: "/admin/tags", icon: "M5 12h14M5 16h12M9 8h6" },
  { label: "Analytics", href: "/admin/analytics", icon: "M4 18V8l4-4 4 8 4-6 4 10" },
  { label: "Import History", href: "/admin/import-history", icon: "M4 12h16M4 18h16" },
  { label: "Trash", href: "/admin/trash", icon: "M5 5l14 7-14 7V5z" },
  { label: "Settings", href: "/admin/settings", icon: "M9 3v18M3 9h18M3 15h18" },
];

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d={path} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/admin";
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (href: string) =>
    href === "/admin"
      ? pathname === "/admin"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <div className="min-h-screen bg-[#040a15] text-slate-100">
      <div className="mx-auto max-w-[1600px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 lg:hidden">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-500/20">
              A
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Admin</p>
              <h1 className="text-lg font-semibold text-white">Control Center</h1>
            </div>
          </div>
          <button
            type="button"
            aria-label="Open sidebar"
            onClick={() => setSidebarOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-3xl border border-slate-800 bg-slate-950/90 text-slate-200 transition hover:border-cyan-500 hover:text-cyan-300"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="relative grid gap-6 lg:grid-cols-[minmax(280px,320px)_1fr]">
          <aside
            className={`fixed inset-y-0 left-0 z-50 w-80 transform flex-shrink-0 overflow-y-auto border-r border-slate-800 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/40 transition duration-300 lg:static lg:translate-x-0 ${
              sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
            } ${collapsed ? "lg:w-24" : "lg:w-80"}`}
          >
            <div className="flex h-full flex-col justify-between">
              <div className="space-y-6">
                <div className={`flex items-center gap-4 rounded-[1.75rem] border border-slate-800 bg-slate-900/80 p-5 transition ${collapsed ? "justify-center" : "justify-between"}`}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-500/20">
                      A
                    </div>
                    <div className={`${collapsed ? "hidden" : "space-y-1"}`}>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-500">ArabSurgQBank</p>
                      <h2 className="text-sm font-semibold text-white">Admin</h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCollapsed((current) => !current)}
                    className="hidden h-11 w-11 items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/80 text-slate-200 transition hover:border-cyan-500 hover:text-cyan-300 lg:inline-flex"
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                      <path d={collapsed ? "M8 5l8 7-8 7" : "M16 5l-8 7 8 7"} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                <div className="rounded-[2rem] border border-slate-800 bg-slate-900/75 p-5 shadow-sm shadow-slate-950/20">
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Health</p>
                  <div className="mt-4 grid gap-4">
                    <div className="rounded-3xl bg-slate-950/70 p-4">
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Users</p>
                      <p className="mt-3 text-2xl font-semibold text-white">1,280</p>
                    </div>
                    <div className="rounded-3xl bg-slate-950/70 p-4">
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Active Today</p>
                      <p className="mt-3 text-2xl font-semibold text-white">347</p>
                    </div>
                  </div>
                </div>

                <nav className="space-y-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`group flex items-center gap-4 rounded-[1.75rem] border px-4 py-3 text-sm font-medium transition duration-200 ${
                        isActive(item.href)
                          ? "border-cyan-500 bg-cyan-500/15 text-cyan-100 shadow-sm shadow-cyan-500/10"
                          : "border-transparent bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:bg-slate-900/95 hover:text-slate-100"
                      } ${collapsed ? "justify-center" : "justify-start"}`}
                    >
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-3xl text-cyan-300 transition ${
                          isActive(item.href) ? "bg-cyan-500/10" : "bg-slate-900/80 group-hover:bg-cyan-500/10"
                        }`}
                      >
                        <Icon path={item.icon} />
                      </span>
                      <span className={`${collapsed ? "hidden" : "truncate"}`}>{item.label}</span>
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="hidden rounded-[1.75rem] border border-slate-800 bg-slate-900/80 p-5 lg:block">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Need help?</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Use the admin sidebar to quickly navigate core management areas with a modern workflow.
                </p>
              </div>
            </div>
          </aside>

          <main className="space-y-6">
            <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-5 shadow-xl shadow-slate-950/30 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Admin workspace</p>
                <h2 className="text-2xl font-semibold text-white">Welcome back, Administrator</h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-2 text-sm text-slate-200 hover:border-cyan-500 hover:text-cyan-100 transition">
                  Export report
                </button>
                <button className="rounded-3xl bg-cyan-500/15 px-4 py-2 text-sm font-semibold text-cyan-300 hover:bg-cyan-500/20 transition">
                  Create new item
                </button>
              </div>
            </div>

            {children}
          </main>
        </div>

        {sidebarOpen ? (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 h-full w-full bg-slate-950/70 backdrop-blur-sm lg:hidden"
          />
        ) : null}
      </div>
    </div>
  );
}
