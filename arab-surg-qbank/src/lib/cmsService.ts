import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  DocumentData,
  QueryConstraint,
  QueryDocumentSnapshot,
  QuerySnapshot,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  startAfter,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { db } from "./firebase";
import {
  Book,
  Chapter,
  Difficulty,
  Explanation,
  ImageRecord,
  ImportJob,
  OcrJob,
  Question,
  Reference,
  SettingItem,
  Subject,
  Tag,
  Topic,
  AiParseJob,
} from "./cmsTypes";

function ensureDb() {
  if (!db) {
    throw new Error(
      "Firebase Firestore is unavailable because one or more NEXT_PUBLIC_FIREBASE_* environment variables are missing."
    );
  }

  return db;
}

function collectionRef(path: string) {
  return collection(ensureDb(), path);
}

function documentRef(path: string, id: string) {
  return doc(ensureDb(), path, id);
}

function snapshotToList<T>(snapshot: QuerySnapshot<DocumentData>): T[] {
  return snapshot.docs.map((doc: QueryDocumentSnapshot<DocumentData>) => ({ id: doc.id, ...(doc.data() as object) } as T));
}

function normalizeSearchText(value: string) {
  return value.trim().toLowerCase();
}

function makeSearchText(value: string) {
  return normalizeSearchText(value);
}

async function getPagedDocuments<T>(path: string, filters: QueryConstraint[] = [], search?: string, pageSize = 18, cursor?: string): Promise<{ items: T[]; nextCursor?: string }> {
  const constraints = [...filters];
  const normalizedSearch = search ? makeSearchText(search) : undefined;

  if (normalizedSearch) {
    constraints.push(where("searchText", ">=", normalizedSearch));
    constraints.push(where("searchText", "<=", `${normalizedSearch}\uf8ff`));
    constraints.push(orderBy("searchText", "asc"));
    constraints.push(orderBy("updatedAt", "desc"));
    constraints.push(orderBy("__name__", "asc"));

    if (cursor) {
      const cursorParts = cursor.split("|", 3);
      const cursorText = cursorParts[0];
      const cursorDate = new Date(Number(cursorParts[1]));
      const cursorId = cursorParts[2];
      if (!Number.isNaN(cursorDate.getTime()) && cursorId) {
        constraints.push(startAfter(cursorText, cursorDate, cursorId));
      }
    }
  } else {
    constraints.push(orderBy("updatedAt", "desc"));
    constraints.push(orderBy("__name__", "asc"));

    if (cursor) {
      const cursorDate = new Date(Number(cursor));
      if (!Number.isNaN(cursorDate.getTime())) {
        constraints.push(startAfter(cursorDate));
      }
    }
  }

  constraints.push(limit(pageSize));

  const snapshot = await getDocs(query(collectionRef(path), ...constraints));
  const items = snapshotToList<T>(snapshot);
  const last = snapshot.docs[snapshot.docs.length - 1];

  const lastData = last ? (last.data() as DocumentData) : null;
  const nextCursor = lastData
    ? normalizedSearch
      ? `${lastData.searchText}|${((lastData.updatedAt as { toMillis?: () => number })?.toMillis?.() ?? Date.now())}|${last.id}`
      : String(((lastData.updatedAt as { toMillis?: () => number }) ?? (lastData.createdAt as { toMillis?: () => number }))?.toMillis?.() ?? Date.now())
    : undefined;

  return { items, nextCursor };
}

async function getDocument<T>(path: string, id: string): Promise<T | null> {
  const snapshot = await getDoc(documentRef(path, id));
  return snapshot.exists() ? ({ id: snapshot.id, ...(snapshot.data() as object) } as T) : null;
}

async function saveDocument<T extends object>(path: string, id: string | undefined, payload: T): Promise<T & { id: string }> {
  const payloadData = payload as Record<string, unknown> & { searchText?: unknown };
  const data = {
    ...payload,
    updatedAt: serverTimestamp(),
    searchText:
      typeof payloadData.searchText === "string"
        ? payloadData.searchText
        : makeSearchText(JSON.stringify(payloadData)),
  } as T & { updatedAt: unknown; searchText: string };

  if (id) {
    await updateDoc(documentRef(path, id), data);
    return { ...payload, id } as T & { id: string };
  }

  const ref = await addDoc(collectionRef(path), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    searchText: data.searchText,
  });

  return { ...payload, id: ref.id } as T & { id: string };
}

async function deleteDocument(path: string, id: string): Promise<void> {
  await deleteDoc(documentRef(path, id));
}

export async function getBooks(options: { search?: string; cursor?: string; pageSize?: number } = {}) {
  return getPagedDocuments<Book>("books", [], options.search, options.pageSize, options.cursor);
}

export async function getBookById(id: string) {
  return getDocument<Book>("books", id);
}

export async function saveBook(book: Book) {
  return saveDocument<Book>("books", book.id, {
    ...book,
    searchText: makeSearchText(book.title),
  });
}

export async function deleteBook(id: string) {
  await deleteDocument("books", id);
}

export async function getSubjects(options: { bookId?: string; search?: string; cursor?: string; pageSize?: number } = {}) {
  const filters: QueryConstraint[] = [];
  if (options.bookId) filters.push(where("bookId", "==", options.bookId));
  return getPagedDocuments<Subject>("subjects", filters, options.search, options.pageSize, options.cursor);
}

export async function getSubjectById(id: string) {
  return getDocument<Subject>("subjects", id);
}

export async function saveSubject(subject: Subject) {
  return saveDocument<Subject>("subjects", subject.id, {
    ...subject,
    searchText: makeSearchText(subject.name),
  });
}

export async function deleteSubject(id: string) {
  await deleteDocument("subjects", id);
}

export async function getChapters(options: { subjectId?: string; bookId?: string; search?: string; cursor?: string; pageSize?: number } = {}) {
  const filters: QueryConstraint[] = [];
  if (options.subjectId) filters.push(where("subjectId", "==", options.subjectId));
  if (options.bookId) filters.push(where("bookId", "==", options.bookId));
  return getPagedDocuments<Chapter>("chapters", filters, options.search, options.pageSize, options.cursor);
}

export async function getChapterById(id: string) {
  return getDocument<Chapter>("chapters", id);
}

export async function saveChapter(chapter: Chapter) {
  return saveDocument<Chapter>("chapters", chapter.id, {
    ...chapter,
    searchText: makeSearchText(`${chapter.number} ${chapter.title}`),
  });
}

export async function deleteChapter(id: string) {
  await deleteDocument("chapters", id);
}

export async function getTopics(options: { chapterId?: string; search?: string; cursor?: string; pageSize?: number } = {}) {
  const filters: QueryConstraint[] = [];
  if (options.chapterId) filters.push(where("chapterId", "==", options.chapterId));
  return getPagedDocuments<Topic>("topics", filters, options.search, options.pageSize, options.cursor);
}

export async function getTopicById(id: string) {
  return getDocument<Topic>("topics", id);
}

export async function saveTopic(topic: Topic) {
  return saveDocument<Topic>("topics", topic.id, {
    ...topic,
    searchText: makeSearchText(topic.name),
  });
}

export async function deleteTopic(id: string) {
  await deleteDocument("topics", id);
}

export async function getTags(options: { search?: string; cursor?: string; pageSize?: number } = {}) {
  return getPagedDocuments<Tag>("tags", [], options.search, options.pageSize, options.cursor);
}

export async function getTagById(id: string) {
  return getDocument<Tag>("tags", id);
}

export async function saveTag(tag: Tag) {
  return saveDocument<Tag>("tags", tag.id, {
    ...tag,
    searchText: makeSearchText(tag.name),
  });
}

export async function deleteTag(id: string) {
  await deleteDocument("tags", id);
}

export async function getDifficulties() {
  return snapshotToList<Difficulty>(
    await getDocs(query(collectionRef("difficulties"), orderBy("rank", "asc")))
  );
}

export async function saveDifficulty(difficulty: Difficulty) {
  return saveDocument<Difficulty>("difficulties", difficulty.id, {
    ...difficulty,
    searchText: makeSearchText(difficulty.label),
  });
}

export async function getMediaItems(options: { search?: string; cursor?: string; pageSize?: number } = {}) {
  return getPagedDocuments<ImageRecord>("images", [], options.search, options.pageSize, options.cursor);
}

export async function getMediaItemById(id: string) {
  return getDocument<ImageRecord>("images", id);
}

export async function saveMediaItem(image: ImageRecord) {
  return saveDocument<ImageRecord>("images", image.id, {
    ...image,
    searchText: makeSearchText(image.name),
  });
}

export async function deleteMediaItem(id: string) {
  await deleteDocument("images", id);
}

export async function getImportJobs(options: { search?: string; cursor?: string; pageSize?: number } = {}) {
  return getPagedDocuments<ImportJob>("importHistory", [], options.search, options.pageSize, options.cursor);
}

export async function getImportJobById(id: string) {
  return getDocument<ImportJob>("importHistory", id);
}

export async function saveImportJob(job: ImportJob) {
  return saveDocument<ImportJob>("importHistory", job.id, {
    ...job,
    searchText: makeSearchText(job.name),
  });
}

export async function deleteImportJob(id: string) {
  await deleteDocument("importHistory", id);
}

export async function getOcrJobs(options: { search?: string; cursor?: string; pageSize?: number } = {}) {
  return getPagedDocuments<OcrJob>("ocrImports", [], options.search, options.pageSize, options.cursor);
}

export async function getOcrJobById(id: string) {
  return getDocument<OcrJob>("ocrImports", id);
}

export async function saveOcrJob(job: OcrJob) {
  return saveDocument<OcrJob>("ocrImports", job.id, {
    ...job,
    searchText: makeSearchText(job.name),
  });
}

export async function deleteOcrJob(id: string) {
  await deleteDocument("ocrImports", id);
}

export async function getAiParseJobs(options: { search?: string; cursor?: string; pageSize?: number } = {}) {
  return getPagedDocuments<AiParseJob>("aiParses", [], options.search, options.pageSize, options.cursor);
}

export async function getAiParseJobById(id: string) {
  return getDocument<AiParseJob>("aiParses", id);
}

export async function saveAiParseJob(job: AiParseJob) {
  return saveDocument<AiParseJob>("aiParses", job.id, {
    ...job,
    searchText: makeSearchText(job.name),
  });
}

export async function deleteAiParseJob(id: string) {
  await deleteDocument("aiParses", id);
}

export async function getSettings(options: { search?: string; cursor?: string; pageSize?: number } = {}) {
  return getPagedDocuments<SettingItem>("settings", [], options.search, options.pageSize, options.cursor);
}

export async function getSettingById(id: string) {
  return getDocument<SettingItem>("settings", id);
}

export async function saveSetting(setting: SettingItem) {
  return saveDocument<SettingItem>("settings", setting.id, {
    ...setting,
    searchText: makeSearchText(`${setting.key} ${setting.value}`),
  });
}

export async function deleteSetting(id: string) {
  await deleteDocument("settings", id);
}

export async function getQuestions(options: {
  search?: string;
  cursor?: string;
  pageSize?: number;
  bookId?: string;
  subjectId?: string;
  chapterId?: string;
  topicId?: string;
  tagId?: string;
  difficultyId?: string;
  status?: string;
  showDeleted?: boolean;
} = {}) {
  const filters: QueryConstraint[] = [];
  if (options.bookId) filters.push(where("bookId", "==", options.bookId));
  if (options.subjectId) filters.push(where("subjectId", "==", options.subjectId));
  if (options.chapterId) filters.push(where("chapterId", "==", options.chapterId));
  if (options.topicId) filters.push(where("topicIds", "array-contains", options.topicId));
  if (options.tagId) filters.push(where("tagIds", "array-contains", options.tagId));
  if (options.difficultyId) filters.push(where("difficultyId", "==", options.difficultyId));
  if (options.status) filters.push(where("status", "==", options.status));
  if (!options.showDeleted) filters.push(where("isDeleted", "==", false));

  return getPagedDocuments<Question>("questions", filters, options.search, options.pageSize, options.cursor);
}

export async function getQuestionById(id: string) {
  return getDocument<Question>("questions", id);
}

export async function saveQuestion(question: Question) {
  const payload: Question = {
    ...question,
    prompt: question.prompt,
    choices: question.choices,
    correctChoiceIndex: Number(question.correctChoiceIndex),
    topicIds: question.topicIds || [],
    tagIds: question.tagIds || [],
    referenceIds: question.referenceIds || [],
    imageIds: question.imageIds || [],
    status: question.status || "draft",
    isDeleted: question.isDeleted ?? false,
    searchText: makeSearchText(
      `${question.prompt} ${question.choices.map((choice) => choice.text).join(" ")} ${question.tagIds.join(" ")} ${question.topicIds.join(" ")}`
    ),
  };

  return saveDocument<Question>("questions", question.id, payload);
}

export async function softDeleteQuestion(id: string) {
  await updateDoc(documentRef("questions", id), {
    isDeleted: true,
    deletedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function restoreQuestion(id: string) {
  await updateDoc(documentRef("questions", id), {
    isDeleted: false,
    deletedAt: null,
    updatedAt: serverTimestamp(),
  });
}

export async function hardDeleteQuestion(id: string) {
  await deleteDocument("questions", id);
}

export async function getTrashQuestions(options: { search?: string; cursor?: string; pageSize?: number } = {}) {
  return getPagedDocuments<Question>("questions", [where("isDeleted", "==", true)], options.search, options.pageSize, options.cursor);
}

export async function getDashboardStats() {
  const dbInstance = ensureDb();
  const totals = await Promise.all([
    getDocs(query(collection(dbInstance, "questions"), where("isDeleted", "==", false))),
    getDocs(query(collection(dbInstance, "books"))),
    getDocs(query(collection(dbInstance, "subjects"))),
    getDocs(query(collection(dbInstance, "chapters"))),
    getDocs(query(collection(dbInstance, "topics"))),
    getDocs(query(collection(dbInstance, "tags"))),
  ]);

  return {
    questionCount: totals[0].size,
    bookCount: totals[1].size,
    subjectCount: totals[2].size,
    chapterCount: totals[3].size,
    topicCount: totals[4].size,
    tagCount: totals[5].size,
  };
}

export async function getAnalyticsSummary() {
  const dbInstance = ensureDb();
  const questions = await getDocs(query(collection(dbInstance, "questions"), where("isDeleted", "==", false)));
  const published = questions.docs.filter((doc) => ((doc.data() as DocumentData).status as string) === "published").length;
  const draft = questions.docs.filter((doc) => ((doc.data() as DocumentData).status as string) === "draft").length;
  const archived = questions.docs.filter((doc) => ((doc.data() as DocumentData).status as string) === "archived").length;

  return {
    total: questions.size,
    published,
    draft,
    archived,
  };
}

export async function getQuestionReferences(questionId: string) {
  const snapshot = await getDocs(query(collectionRef("references"), where("questionId", "==", questionId), orderBy("createdAt", "asc")));
  return snapshotToList<Reference>(snapshot);
}

export async function saveReference(reference: Reference) {
  return saveDocument<Reference>("references", reference.id, {
    ...reference,
    searchText: makeSearchText(reference.source),
  });
}

export async function deleteReference(id: string) {
  await deleteDocument("references", id);
}

export async function getQuestionExplanations(questionId: string) {
  const snapshot = await getDocs(query(collectionRef("explanations"), where("questionId", "==", questionId), orderBy("createdAt", "asc")));
  return snapshotToList<Explanation>(snapshot);
}

export async function saveExplanation(explanation: Explanation) {
  return saveDocument<Explanation>("explanations", explanation.id, {
    ...explanation,
    searchText: makeSearchText(explanation.body),
  });
}

export async function deleteExplanation(id: string) {
  await deleteDocument("explanations", id);
}

export async function getCollectionItems<T>(collection: string, options: { search?: string; cursor?: string; pageSize?: number; filters?: QueryConstraint[] } = {}) {
  return getPagedDocuments<T>(collection, options.filters, options.search, options.pageSize, options.cursor);
}

export async function getCollectionItemById<T>(collection: string, id: string) {
  return getDocument<T>(collection, id);
}

export async function saveCollectionItem<T extends object>(collection: string, item: T & { id?: string }) {
  return saveDocument<T>(collection, item.id, item);
}

export async function deleteCollectionItem(collection: string, id: string) {
  await deleteDocument(collection, id);
}

export async function getModuleItems<T>(collection: string, options: { search?: string; cursor?: string; pageSize?: number; filters?: Record<string, string> } = {}) {
  const filterConstraints: QueryConstraint[] = [];
  if (options.filters) {
    Object.entries(options.filters).forEach(([key, value]) => {
      if (value) {
        filterConstraints.push(where(key, "==", value));
      }
    });
  }

  return getCollectionItems<T>(collection, {
    search: options.search,
    cursor: options.cursor,
    pageSize: options.pageSize,
    filters: filterConstraints,
  });
}

export async function getModuleItemById<T>(collection: string, id: string) {
  return getCollectionItemById<T>(collection, id);
}

export async function saveModuleItem<T extends object>(collection: string, item: T & { id?: string }) {
  if (collection === "questions") {
    return saveQuestion(item as unknown as Question) as unknown as T & { id: string };
  }

  if (collection === "books") {
    return saveBook(item as unknown as Book) as unknown as T & { id: string };
  }

  if (collection === "subjects") {
    return saveSubject(item as unknown as Subject) as unknown as T & { id: string };
  }

  if (collection === "chapters") {
    return saveChapter(item as unknown as Chapter) as unknown as T & { id: string };
  }

  if (collection === "topics") {
    return saveTopic(item as unknown as Topic) as unknown as T & { id: string };
  }

  if (collection === "tags") {
    return saveTag(item as unknown as Tag) as unknown as T & { id: string };
  }

  if (collection === "images") {
    return saveMediaItem(item as unknown as ImageRecord) as unknown as T & { id: string };
  }

  if (collection === "importHistory") {
    return saveImportJob(item as unknown as ImportJob) as unknown as T & { id: string };
  }

  if (collection === "ocrImports") {
    return saveOcrJob(item as unknown as OcrJob) as unknown as T & { id: string };
  }

  if (collection === "aiParses") {
    return saveAiParseJob(item as unknown as AiParseJob) as unknown as T & { id: string };
  }

  if (collection === "settings") {
    return saveSetting(item as unknown as SettingItem) as unknown as T & { id: string };
  }

  return saveCollectionItem<T>(collection, item);
}

export async function deleteModuleItem(collection: string, id: string) {
  await deleteCollectionItem(collection, id);
}

export async function batchDeleteCollection(path: string, ids: string[]) {
  const batch = writeBatch(ensureDb());
  ids.forEach((id) => batch.delete(documentRef(path, id)));
  await batch.commit();
}
