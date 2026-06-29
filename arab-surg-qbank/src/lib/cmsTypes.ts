import type { Timestamp } from "firebase/firestore";

export type EntityBase = {
  id?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
};

export type Book = EntityBase & {
  title: string;
  description?: string;
  color: string;
  coverUrl?: string;
  searchText: string;
};

export type Subject = EntityBase & {
  bookId: string;
  name: string;
  description?: string;
  searchText: string;
};

export type Chapter = EntityBase & {
  bookId: string;
  subjectId: string;
  title: string;
  number: number;
  summary?: string;
  searchText: string;
};

export type Topic = EntityBase & {
  chapterId: string;
  name: string;
  summary?: string;
  searchText: string;
};

export type Tag = EntityBase & {
  name: string;
  color: string;
  searchText: string;
};

export type Difficulty = EntityBase & {
  label: string;
  value: string;
  rank: number;
  searchText: string;
};

export type Reference = EntityBase & {
  questionId: string;
  source: string;
  url?: string;
  note?: string;
  searchText: string;
};

export type Explanation = EntityBase & {
  questionId: string;
  body: string;
  searchText: string;
};

export type ImageRecord = EntityBase & {
  name: string;
  url: string;
  caption?: string;
  bookId?: string;
  subjectId?: string;
  chapterId?: string;
  questionId?: string;
  searchText: string;
};

export type QuestionChoice = {
  label: string;
  text: string;
};

export type Question = EntityBase & {
  bookId: string;
  subjectId: string;
  chapterId: string;
  topicIds: string[];
  tagIds: string[];
  difficultyId: string;
  prompt: string;
  choices: QuestionChoice[];
  correctChoiceIndex: number;
  explanationId?: string;
  referenceIds: string[];
  imageIds: string[];
  status: "draft" | "published" | "archived";
  isDeleted?: boolean;
  deletedAt?: Timestamp | null;
  searchText: string;
};

export type ImportJob = EntityBase & {
  name: string;
  sourceType: "manual" | "csv" | "json" | "ocr" | "ai" | "pdf" | "docx" | "xlsx";
  fileName?: string;
  status: "pending" | "processing" | "completed" | "failed";
  importedCount: number;
  errorMessage?: string;
  metadata?: Record<string, any>;
  searchText: string;
};

export type OcrJob = EntityBase & {
  name: string;
  sourceUrl?: string;
  status: "pending" | "processing" | "completed" | "failed";
  extractedText: string;
  errorMessage?: string;
  searchText: string;
};

export type AiParseJob = EntityBase & {
  name: string;
  sourceText: string;
  status: "pending" | "processing" | "completed" | "failed";
  parsedQuestionIds: string[];
  errorMessage?: string;
  searchText: string;
};

export type SettingItem = EntityBase & {
  key: string;
  value: string;
  description?: string;
  category?: string;
  searchText: string;
};
