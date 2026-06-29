import { collection, doc, Timestamp, writeBatch } from "firebase/firestore";
import { db } from "./firebase";
import { Question } from "./cmsTypes";

export type ParsedQuestion = Omit<Question, "searchText" | "explanationId"> & {
  module?: string;
  topic?: string;
  explanation?: string;
  images?: string[];
  tables?: string[];
  correctChoiceIndex?: number;
  duplicate?: boolean;
  validationIssues?: string[];
};

export type ImportReport = {
  total: number;
  imported: number;
  failed: number;
  duplicates: number;
  missingExplanation: number;
  missingAnswer: number;
  errors: string[];
};

function getDb() {
  if (!db) {
    throw new Error("Firebase Firestore is unavailable.");
  }
  return db;
}

export async function saveQuestionBatch(questions: ParsedQuestion[]) {
  const dbInstance = getDb();
  const chunkSize = 200;
  const results: { id: string; success: boolean; error?: string }[] = [];

  for (let i = 0; i < questions.length; i += chunkSize) {
    const batch = writeBatch(dbInstance);
    const chunk = questions.slice(i, i + chunkSize);

    chunk.forEach((question) => {
      const ref = question.id ? doc(dbInstance, "questions", question.id) : doc(collection(dbInstance, "questions"));
      const id = ref.id;
      const payload: Question = {
        ...question,
        id,
        searchText: `${question.prompt} ${question.choices.map((choice) => choice.text).join(" ")}`,
        status: question.status || "draft",
        isDeleted: false,
        topicIds: question.topicIds || [],
        tagIds: question.tagIds || [],
        referenceIds: question.referenceIds || [],
        imageIds: question.imageIds || [],
        correctChoiceIndex: Number(question.correctChoiceIndex ?? 0),
      };

      batch.set(ref, {
        ...payload,
        updatedAt: Timestamp.now(),
        createdAt: question.createdAt ?? Timestamp.now(),
      });
      results.push({ id, success: true });
    });

    await batch.commit();
  }

  return results;
}

export function buildImportReport(questions: ParsedQuestion[]) {
  const total = questions.length;
  const imported = questions.filter((question) => !question.duplicate && !(question.validationIssues?.length)).length;
  const duplicates = questions.filter((question) => question.duplicate).length;
  const missingExplanation = questions.filter((question) => !question.explanation).length;
  const missingAnswer = questions.filter((question) => question.correctChoiceIndex === undefined || question.correctChoiceIndex === null).length;
  const failed = questions.filter((question) => question.validationIssues?.length).length;

  return {
    total,
    imported,
    failed,
    duplicates,
    missingExplanation,
    missingAnswer,
    errors: questions.filter((question) => question.validationIssues?.length).flatMap((question) => question.validationIssues ?? []),
  };
}
