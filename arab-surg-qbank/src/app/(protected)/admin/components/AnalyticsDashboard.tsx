"use client";

import { useEffect, useState } from "react";
import { getAnalyticsSummary, getDashboardStats } from "@/lib/cmsService";

type DashboardStats = {
  questionCount: number;
  bookCount: number;
  subjectCount: number;
  chapterCount: number;
  topicCount: number;
  tagCount: number;
};

type AnalyticsSummary = {
  total: number;
  published: number;
  draft: number;
  archived: number;
};

export default function AnalyticsDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      setLoading(true);
      const [dashboard, analytics] = await Promise.all([getDashboardStats(), getAnalyticsSummary()]);
      if (!isMounted) return;
      setStats(dashboard);
      setSummary(analytics);
      setLoading(false);
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading || !stats || !summary) {
    return <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 text-center text-slate-400">Loading analytics…</div>;
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[
          { label: "Published questions", value: summary.published },
          { label: "Draft questions", value: summary.draft },
          { label: "Archived questions", value: summary.archived },
          { label: "Total questions", value: stats.questionCount },
          { label: "Books", value: stats.bookCount },
          { label: "Subjects", value: stats.subjectCount },
        ].map((metric) => (
          <div key={metric.label} className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-sm shadow-slate-950/10">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{metric.label}</p>
            <p className="mt-5 text-4xl font-semibold text-white">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
        <h2 className="text-2xl font-semibold text-white">Publishing health</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Published share</p>
            <p className="mt-3 text-3xl font-semibold text-white">{Math.round((summary.published / Math.max(summary.total, 1)) * 100)}%</p>
          </div>
          <div className="rounded-3xl bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Draft share</p>
            <p className="mt-3 text-3xl font-semibold text-white">{Math.round((summary.draft / Math.max(summary.total, 1)) * 100)}%</p>
          </div>
          <div className="rounded-3xl bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Archived share</p>
            <p className="mt-3 text-3xl font-semibold text-white">{Math.round((summary.archived / Math.max(summary.total, 1)) * 100)}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
