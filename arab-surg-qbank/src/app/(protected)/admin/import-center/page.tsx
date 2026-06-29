"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ImportJob } from "@/lib/cmsTypes";
import { saveImportJob } from "@/lib/cmsService";

const sourceOptions = [
  { label: "PDF", value: "pdf" },
  { label: "Word (.docx)", value: "docx" },
  { label: "Excel (.xlsx)", value: "xlsx" },
  { label: "CSV", value: "csv" },
  { label: "JSON", value: "json" },
];

const statusOptions = [
  { label: "Pending", value: "pending" },
  { label: "Processing", value: "processing" },
  { label: "Completed", value: "completed" },
  { label: "Failed", value: "failed" },
];

const mockQueue: Array<Partial<ImportJob>> = [
  { id: "job-01", name: "Surgery question bank import", sourceType: "pdf", status: "processing", importedCount: 0 },
  { id: "job-02", name: "Excel practice set", sourceType: "xlsx", status: "pending", importedCount: 0 },
  { id: "job-03", name: "Word question set", sourceType: "docx", status: "pending", importedCount: 0 },
];

const mockHistory: Array<Partial<ImportJob>> = [
  { id: "history-01", name: "Emergency surgery CSV", sourceType: "csv", status: "completed", importedCount: 162, fileName: "emergency-surgery.csv" },
  { id: "history-02", name: "GI surgery PDF", sourceType: "pdf", status: "completed", importedCount: 85, fileName: "gi-surgery.pdf" },
  { id: "history-03", name: "Trauma question bank", sourceType: "docx", status: "failed", importedCount: 0, fileName: "trauma-bank.docx" },
];

function UploadCard({ title, description, accept, type }: { title: string; description: string; accept: string; type: string }) {
  return (
    <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-xl shadow-slate-950/20 transition hover:border-cyan-500/40 hover:bg-slate-900/95">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
      <label className="mt-6 flex cursor-pointer items-center justify-between rounded-3xl border border-slate-800 bg-slate-900/80 px-5 py-4 text-sm font-semibold text-cyan-300 transition hover:border-cyan-500 hover:text-cyan-100">
        <span>Choose {type}</span>
        <input type="file" accept={accept} className="hidden" />
      </label>
    </div>
  );
}

export default function ImportCenterPage() {
  const router = useRouter();
  const [jobName, setJobName] = useState("");
  const [sourceType, setSourceType] = useState("pdf");
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState("pending");
  const [isSaving, setIsSaving] = useState(false);

  const dashboardStats = useMemo(
    () => [
      { label: "Queued imports", value: mockQueue.length },
      { label: "Completed imports", value: mockHistory.filter((item) => item.status === "completed").length },
      { label: "Failed imports", value: mockHistory.filter((item) => item.status === "failed").length },
      { label: "Available sources", value: sourceOptions.length },
    ],
    []
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);

    const newJob: ImportJob = {
      id: undefined,
      name: jobName || `${sourceType.toUpperCase()} import job`,
      sourceType: sourceType as ImportJob["sourceType"],
      fileName: fileName || `${sourceType}-upload`,
      status: status as ImportJob["status"],
      importedCount: 0,
      searchText: `${jobName} ${fileName}`.trim(),
    };

    try {
      await saveImportJob(newJob);
      router.refresh();
      setJobName("");
      setFileName("");
      setStatus("pending");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/40">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Import Center</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Upload and manage content imports.</h1>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Process PDF, Word, Excel, CSV, and JSON imports with a centralized queue and a complete history log.
              Start new uploads, track job progress, and review past imports from one place.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dashboardStats.map((stat) => (
              <div key={stat.label} className="rounded-[1.75rem] border border-slate-800 bg-slate-900/80 p-5 shadow-sm shadow-slate-950/10">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">{stat.label}</p>
                <p className="mt-4 text-3xl font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Upload area</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">Choose a source type and upload your file to create an import job. Use the form to save the import request to history.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-200">
                  <span>Job name</span>
                  <input
                    value={jobName}
                    onChange={(event) => setJobName(event.target.value)}
                    placeholder="Enter job title"
                    className="w-full rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-200">
                  <span>Source type</span>
                  <select
                    value={sourceType}
                    onChange={(event) => setSourceType(event.target.value)}
                    className="w-full rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    {sourceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-200">
                  <span>File name</span>
                  <input
                    value={fileName}
                    onChange={(event) => setFileName(event.target.value)}
                    placeholder="example-upload.pdf"
                    className="w-full rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-200">
                  <span>Job status</span>
                  <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    className="w-full rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <UploadCard title="PDF upload" description="Drag or select a PDF file for import." accept=".pdf" type="PDF" />
                <UploadCard title="Word upload" description="Import a .docx file with structured content." accept=".docx" type="Word" />
                <UploadCard title="Excel upload" description="Upload an Excel workbook for batch import." accept=".xlsx" type="Excel" />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-50"
                >
                  {isSaving ? "Creating job…" : "Create import job"}
                </button>
                <p className="text-sm text-slate-500">Only PDF, Word, Excel, CSV, and JSON imports are supported in the current workflow.</p>
              </div>
            </form>
          </div>

          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-white">Import queue</h2>
                <p className="mt-2 text-sm text-slate-400">Jobs waiting for processing or currently running.</p>
              </div>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.35em] text-slate-400">Live</span>
            </div>

            <div className="mt-6 space-y-4">
              {mockQueue.map((job) => (
                <div key={job.id} className="rounded-[1.75rem] border border-slate-800 bg-slate-900/80 p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-white">{job.name}</p>
                      <p className="mt-2 text-sm text-slate-400">{job.sourceType?.toUpperCase()} import job</p>
                    </div>
                    <div className="space-y-2 text-right text-sm">
                      <p className="text-slate-400">Status</p>
                      <p className="font-semibold text-white capitalize">{job.status}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Import history</h2>
            <p className="mt-3 text-sm text-slate-400">Review completed imports, errors, and processed file names.</p>

            <div className="mt-6 overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/80">
              <table className="min-w-full divide-y divide-slate-800 text-sm text-slate-200">
                <thead className="bg-slate-950/95 text-left text-xs uppercase tracking-[0.35em] text-slate-500">
                  <tr>
                    <th className="px-4 py-4">Name</th>
                    <th className="px-4 py-4">Source</th>
                    <th className="px-4 py-4">Imported</th>
                    <th className="px-4 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-900/80">
                  {mockHistory.map((job) => (
                    <tr key={job.id} className="hover:bg-slate-950/70">
                      <td className="px-4 py-4">{job.name}</td>
                      <td className="px-4 py-4">{job.sourceType?.toUpperCase()}</td>
                      <td className="px-4 py-4">{job.importedCount}</td>
                      <td className="px-4 py-4 capitalize text-slate-200">{job.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Import workflow</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { title: "Upload source", description: "Select PDF, Word, Excel, CSV, or JSON files for import." },
                { title: "Create job", description: "Save metadata and queue the import for processing." },
                { title: "Monitor queue", description: "Track jobs that are pending or processing." },
                { title: "View history", description: "Inspect completed and failed imports with details." },
              ].map((step) => (
                <div key={step.title} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{step.title}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
