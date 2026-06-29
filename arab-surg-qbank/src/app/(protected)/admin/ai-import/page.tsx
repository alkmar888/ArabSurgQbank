"use client";

import { useMemo, useState } from "react";
import type { ParsedQuestion } from "../../../../lib/aiImportService";
import { buildImportReport, saveQuestionBatch } from "../../../../lib/aiImportService";
import { parseDocxFile, parseExcelFile, parsePdfFile } from "../../../../lib/aiImportParser";

const supportedTypes = [
  { label: "PDF", value: "application/pdf" },
  { label: "Word (.docx)", value: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
  { label: "Excel (.xlsx)", value: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
];

function Badge({ text, color }: { text: string; color: string }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] ${color}`}>
      {text}
    </span>
  );
}

function QuestionRow({ question, index, selected, toggleSelection }: { question: ParsedQuestion; index: number; selected: boolean; toggleSelection: (id: string) => void }) {
  return (
    <tr className={`transition ${selected ? "bg-slate-900" : "hover:bg-slate-950/70"}`}>
      <td className="px-4 py-4">
        <input type="checkbox" checked={selected} onChange={() => toggleSelection(question.id || String(index))} className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-cyan-400 focus:ring-cyan-400" />
      </td>
      <td className="px-4 py-4 text-sm text-slate-200">{question.module || "Unknown"}</td>
      <td className="px-4 py-4 text-sm text-slate-200">{question.topic || "Unknown"}</td>
      <td className="px-4 py-4 text-sm text-slate-200">{question.prompt}</td>
      <td className="px-4 py-4 text-sm text-slate-200">{question.choices?.map((choice) => `${choice.label}: ${choice.text}`).join(" | ")}</td>
      <td className="px-4 py-4 text-sm text-slate-200">{question.correctChoiceIndex !== undefined ? String.fromCharCode(65 + question.correctChoiceIndex) : "–"}</td>
      <td className="px-4 py-4 text-sm text-slate-200">{question.explanation || "Missing"}</td>
      <td className="px-4 py-4 text-sm text-slate-200">{question.images?.length || 0}</td>
      <td className="px-4 py-4 text-sm text-slate-200">{question.tables?.length || 0}</td>
    </tr>
  );
}

export default function AiImportPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [questions, setQuestions] = useState<ParsedQuestion[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Idle");
  const [report, setReport] = useState<ReturnType<typeof buildImportReport> | null>(null);
  const [processing, setProcessing] = useState(false);

  const duplicateKeys = useMemo(() => {
    const seen = new Map<string, number>();
    questions.forEach((question) => {
      const key = `${question.prompt.trim().toLowerCase()}|${question.choices.map((choice) => choice.text.trim().toLowerCase()).join("|")}`;
      seen.set(key, (seen.get(key) ?? 0) + 1);
    });
    return new Set(Array.from(seen.entries()).filter(([, count]) => count > 1).map(([key]) => key));
  }, [questions]);

  const parsedQuestions = useMemo(() => {
    return questions.map((question) => {
      const key = `${question.prompt.trim().toLowerCase()}|${question.choices.map((choice) => choice.text.trim().toLowerCase()).join("|")}`;
      return {
        ...question,
        duplicate: duplicateKeys.has(key),
        validationIssues: [
          ...(question.prompt ? [] : ["Missing question stem"]),
          ...((question.choices?.length ?? 0) < 2 ? ["Not enough choices"] : []),
          ...(question.correctChoiceIndex === undefined || question.correctChoiceIndex === null ? ["Missing correct answer"] : []),
          ...(question.explanation ? [] : ["Missing explanation"]),
        ],
      };
    });
  }, [duplicateKeys, questions]);

  const selectedQuestions = useMemo(() => {
    return parsedQuestions.filter((question, index) => {
      const id = question.id || String(index);
      return selectedIds.has(id);
    });
  }, [parsedQuestions, selectedIds]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (!file) return;
    setSelectedFile(file);
    setStatus("Extracting questions…");
    setProgress(10);

    let parsed: ParsedQuestion[] = [];
    if (file.type === "application/pdf") {
      parsed = await parsePdfFile(file, setProgress);
    } else if (file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      parsed = await parseDocxFile(file, setProgress);
    } else if (file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
      parsed = await parseExcelFile(file, setProgress);
    }

    setQuestions(parsed.map((question, index) => ({ ...question, id: `parsed-${index}` })));
    setSelectedIds(new Set(parsed.map((_, index) => `parsed-${index}`)));
    setStatus(`Extracted ${parsed.length} questions`);
    setProgress(100);
  };

  const handleToggleSelection = (id: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleDeleteSelected = () => {
    setQuestions((current) => current.filter((question, index) => !selectedIds.has(question.id || String(index))));
    setSelectedIds(new Set());
  };

  const handleSave = async () => {
    setProcessing(true);
    setStatus("Saving approved questions…");
    setProgress(5);

    const approved = parsedQuestions.filter((question) => !question.duplicate && !(question.validationIssues?.length));
    const chunkSize = Math.max(1, Math.ceil(approved.length / 10));

    for (let i = 0; i < approved.length; i += chunkSize) {
      const chunk = approved.slice(i, i + chunkSize);
      await saveQuestionBatch(chunk);
      setProgress(Math.min(100, Math.round(((i + chunk.length) / approved.length) * 100)));
    }

    setReport(buildImportReport(parsedQuestions));
    setStatus("Import complete");
    setProcessing(false);
  };

  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/40">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">AI Import Engine</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Extract questions automatically from files.</h1>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Upload PDF, Word, or Excel documents and review every extracted question before writing to Firestore.
              The engine detects modules, topics, stems, answer choices, explanations, images, and tables.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Status</p>
            <p className="mt-3 text-3xl font-semibold text-white">{status}</p>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-cyan-500 transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-2 text-xs uppercase tracking-[0.35em] text-slate-500">Progress: {progress}%</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">Upload document</h2>
                <p className="mt-2 text-sm text-slate-400">Upload a PDF, Word, or Excel file to begin automatic extraction.</p>
              </div>
              <label className="inline-flex cursor-pointer items-center rounded-3xl border border-cyan-500/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20">
                Select file
                <input type="file" accept=".pdf,.docx,.xlsx" onChange={handleFileChange} className="sr-only" />
              </label>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {supportedTypes.map((type) => (
                <div key={type.value} className="rounded-[1.75rem] border border-slate-800 bg-slate-900/80 p-5">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{type.label}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{type.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-white">Review extracted questions</h2>
                <p className="mt-2 text-sm text-slate-400">Edit any field inline and remove duplicates before saving.</p>
              </div>
              <button
                type="button"
                disabled={!questions.length}
                onClick={handleDeleteSelected}
                className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-rose-500 hover:text-rose-200 disabled:opacity-50"
              >
                Delete selected ({selectedIds.size})
              </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/80">
              <table className="min-w-full divide-y divide-slate-800 text-sm text-slate-200">
                <thead className="bg-slate-950/95 text-left text-xs uppercase tracking-[0.35em] text-slate-500">
                  <tr>
                    <th className="px-4 py-4">Select</th>
                    <th className="px-4 py-4">Module</th>
                    <th className="px-4 py-4">Topic</th>
                    <th className="px-4 py-4">Question</th>
                    <th className="px-4 py-4">Choices</th>
                    <th className="px-4 py-4">Answer</th>
                    <th className="px-4 py-4">Explanation</th>
                    <th className="px-4 py-4">Images</th>
                    <th className="px-4 py-4">Tables</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-900/80">
                  {parsedQuestions.map((question, index) => {
                    const id = question.id || String(index);
                    return (
                      <QuestionRow
                        key={id}
                        question={question}
                        index={index}
                        selected={selectedIds.has(id)}
                        toggleSelection={handleToggleSelection}
                      />
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Import summary</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Total extracted</p>
                <p className="mt-2 text-3xl font-semibold text-white">{parsedQuestions.length}</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Duplicates</p>
                <p className="mt-2 text-3xl font-semibold text-white">{parsedQuestions.filter((question) => question.duplicate).length}</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Needs review</p>
                <p className="mt-2 text-3xl font-semibold text-white">{parsedQuestions.filter((question) => question.validationIssues?.length).length}</p>
              </div>
            </div>
            <button
              type="button"
              disabled={!parsedQuestions.length || processing}
              onClick={handleSave}
              className="mt-6 w-full rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400 disabled:opacity-50"
            >
              {processing ? "Saving…" : "Save approved questions"}
            </button>
          </div>

          {report ? (
            <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
              <h2 className="text-2xl font-semibold text-white">Final report</h2>
              <div className="mt-6 space-y-4 text-sm text-slate-200">
                <div className="rounded-3xl bg-slate-900/80 p-5">
                  <p className="text-slate-400">Total questions found</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{report.total}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-slate-400">Imported</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{report.imported}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-slate-400">Failed</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{report.failed}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-slate-400">Duplicate</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{report.duplicates}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-slate-400">Missing explanation</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{report.missingExplanation}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-slate-400">Missing answer</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{report.missingAnswer}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </aside>
      </section>
    </div>
  );
}
