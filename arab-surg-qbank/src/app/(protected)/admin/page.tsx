import { getDashboardStats } from "@/lib/cmsService";

export default async function AdminPage() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/40">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="max-w-3xl space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Content Management</p>
              <h1 className="text-4xl font-semibold text-white sm:text-5xl">
                Build, organize, and publish your question bank with complete admin control.
              </h1>
              <p className="text-sm leading-7 text-slate-400 sm:text-base">
                A centralized workflow for books, subjects, chapters, questions, and media that keeps your exam content polished,
                consistent, and ready for learners.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Smart imports", value: "Excel, PDF, OCR", icon: "📥" },
                { label: "Bulk edits", value: "Publish, archive, tag", icon: "🧩" },
                { label: "Rich media", value: "Images & attachments", icon: "🖼️" },
                { label: "Live preview", value: "Question rendering", icon: "👁️" },
              ].map((item) => (
                <div key={item.label} className="rounded-[1.75rem] border border-slate-800 bg-slate-900/80 p-5 shadow-sm shadow-slate-950/20">
                  <div className="flex items-center gap-4 text-white">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-cyan-500/15 text-xl">
                      {item.icon}
                    </span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{item.label}</p>
                      <p className="mt-2 text-lg font-semibold">{item.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-7 shadow-xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Live metrics</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { title: "Total questions", value: stats.questionCount },
                { title: "Books", value: stats.bookCount },
                { title: "Subjects", value: stats.subjectCount },
                { title: "Topics", value: stats.topicCount },
              ].map((stat) => (
                <div key={stat.title} className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{stat.title}</p>
                  <p className="mt-4 text-3xl font-semibold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <article className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Question workflow</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">From import to publish.</h2>
            </div>
            <button className="rounded-3xl bg-cyan-500/15 px-5 py-3 text-sm font-semibold text-cyan-300 hover:bg-cyan-500/20 transition">
              Explore workflows
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { title: "Question Browser", description: "Search, filter, and preview every question." },
              { title: "Upload Questions", description: "Import content from spreadsheets, PDFs, and files." },
              { title: "Books library", description: "Categorize and link questions across reference texts." },
              { title: "Analytics & reporting", description: "Track performance and admin actions in one place." },
            ].map((item) => (
              <div key={item.title} className="rounded-[1.75rem] border border-slate-800 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-cyan-500/30 hover:bg-slate-900/95">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{item.title}</p>
                <p className="mt-4 text-lg font-semibold text-white">{item.title}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Publishing steps</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Professional content management.</h2>
          <div className="mt-6 space-y-4">
            {[
              { step: "01", title: "Import & detect", detail: "Automatically identify questions, answers, images, references, and chapters." },
              { step: "02", title: "Review & enrich", detail: "Edit rich text, add tags, media, and validate before publishing." },
              { step: "03", title: "Publish & manage", detail: "Bulk publish, archive, or move content across topics and specialties." },
            ].map((item) => (
              <div key={item.step} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-300 text-lg font-semibold">
                    {item.step}
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{item.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
