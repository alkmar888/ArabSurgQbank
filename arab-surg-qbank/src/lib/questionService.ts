import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { db } from "./firebase";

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

function snapshotToData<T>(snapshot: any): T[] {
  return snapshot.docs.map((doc: any) => ({ id: doc.id, ...(doc.data() as object) } as T));
}

export type Book = {
  id?: string;
  title: string;
  color: string;
  coverUrl?: string;
  createdAt?: any;
  updatedAt?: any;
};

export type Subject = {
  id?: string;
  bookId: string;
  name: string;
  createdAt?: any;
  updatedAt?: any;
};

export type Chapter = {
  id?: string;
  bookId: string;
  subjectId: string;
  number: number;
  name: string;
  questionCount: number;
  createdAt?: any;
  updatedAt?: any;
};

export type QuestionChoice = {
  label: string;
  text: string;
};

export type Question = {
  id?: string;
  bookId: string;
  subjectId: string;
  chapterId: string;
  number: number;
  text: string;
  choices: QuestionChoice[];
  correctAnswer: string;
  explanation: string;
  difficulty: string;
  tags: string[];
  imageUrl?: string;
  references: string;
  active: boolean;
  createdAt?: any;
  updatedAt?: any;
};

export type ImageRecord = {
  id?: string;
  name: string;
  bookId?: string;
  subjectId?: string;
  chapterId?: string;
  imageUrl: string;
  createdAt?: any;
};

export async function getBooks(): Promise<Book[]> {
  const snapshot = await getDocs(query(collectionRef("books"), orderBy("title", "asc")));
  return snapshotToData<Book>(snapshot);
}

export async function saveBook(book: Book): Promise<Book> {
  const data = {
    title: book.title,
    color: book.color,
    coverUrl: book.coverUrl ?? "",
    updatedAt: serverTimestamp(),
  };

  if (book.id) {
    await updateDoc(documentRef("books", book.id), data);
    return book;
  }

  const ref = await addDoc(collectionRef("books"), {
    ...data,
    createdAt: serverTimestamp(),
  });

  return { ...book, id: ref.id };
}

export async function deleteBook(id: string): Promise<void> {
  await deleteDoc(documentRef("books", id));
}

export async function getSubjects(bookId?: string): Promise<Subject[]> {
  const constraints: any[] = [orderBy("name", "asc")];
  if (bookId) {
    constraints.unshift(where("bookId", "==", bookId));
  }
  const snapshot = await getDocs(query(collectionRef("subjects"), ...constraints));
  return snapshotToData<Subject>(snapshot);
}

export async function saveSubject(subject: Subject): Promise<Subject> {
  const data = {
    bookId: subject.bookId,
    name: subject.name,
    updatedAt: serverTimestamp(),
  };

  if (subject.id) {
    await updateDoc(documentRef("subjects", subject.id), data);
    return subject;
  }

  const ref = await addDoc(collectionRef("subjects"), {
    ...data,
    createdAt: serverTimestamp(),
  });

  return { ...subject, id: ref.id };
}

export async function deleteSubject(id: string): Promise<void> {
  await deleteDoc(documentRef("subjects", id));
}

export async function getChapters(subjectId?: string, bookId?: string): Promise<Chapter[]> {
  const constraints: any[] = [orderBy("number", "asc")];
  if (subjectId) {
    constraints.unshift(where("subjectId", "==", subjectId));
  }
  if (bookId) {
    constraints.unshift(where("bookId", "==", bookId));
  }
  const snapshot = await getDocs(query(collectionRef("chapters"), ...constraints));
  return snapshotToData<Chapter>(snapshot);
}

export async function saveChapter(chapter: Chapter): Promise<Chapter> {
  const data = {
    bookId: chapter.bookId,
    subjectId: chapter.subjectId,
    number: chapter.number,
    name: chapter.name,
    questionCount: chapter.questionCount ?? 0,
    updatedAt: serverTimestamp(),
  };

  if (chapter.id) {
    await updateDoc(documentRef("chapters", chapter.id), data);
    return chapter;
  }

  const ref = await addDoc(collectionRef("chapters"), {
    ...data,
    createdAt: serverTimestamp(),
  });

  return { ...chapter, id: ref.id };
}

export async function deleteChapter(id: string): Promise<void> {
  await deleteDoc(documentRef("chapters", id));
}

export async function getQuestions(filters: {
  bookId?: string;
  subjectId?: string;
  chapterId?: string;
} = {}): Promise<Question[]> {
  const constraints: any[] = [];

  if (filters.bookId) {
    constraints.push(where("bookId", "==", filters.bookId));
  }
  if (filters.subjectId) {
    constraints.push(where("subjectId", "==", filters.subjectId));
  }
  if (filters.chapterId) {
    constraints.push(where("chapterId", "==", filters.chapterId));
  }

  constraints.push(orderBy("number", "asc"));
  const snapshot = await getDocs(query(collectionRef("questions"), ...constraints));
  return snapshotToData<Question>(snapshot);
}

export async function getQuestionById(id: string): Promise<Question | null> {
  const snapshot = await getDoc(documentRef("questions", id));
  return snapshot.exists() ? ({ id: snapshot.id, ...(snapshot.data() as Question) } as Question) : null;
}

export async function getLatestQuestion(): Promise<Question | null> {
  const snapshot = await getDocs(query(collectionRef("questions"), orderBy("createdAt", "desc"), limit(1)));
  return snapshot.empty ? null : ({ id: snapshot.docs[0].id, ...(snapshot.docs[0].data() as Question) } as Question);
}

export async function saveQuestion(question: Question): Promise<Question> {
  const data = {
    bookId: question.bookId,
    subjectId: question.subjectId,
    chapterId: question.chapterId,
    number: question.number,
    text: question.text,
    choices: question.choices,
    correctAnswer: question.correctAnswer,
    explanation: question.explanation,
    difficulty: question.difficulty,
    tags: question.tags,
    imageUrl: question.imageUrl ?? "",
    references: question.references,
    active: question.active,
    updatedAt: serverTimestamp(),
  };

  if (question.id) {
    const questionRef = documentRef("questions", question.id);
    const existing = await getDoc(questionRef);
    const previousChapterId = existing.exists() ? (existing.data() as Question).chapterId : undefined;
    await updateDoc(questionRef, data);

    if (previousChapterId && previousChapterId !== question.chapterId) {
      await updateDoc(documentRef("chapters", previousChapterId), { questionCount: increment(-1) });
      await updateDoc(documentRef("chapters", question.chapterId), { questionCount: increment(1) });
    }

    return question;
  }

  const ref = await addDoc(collectionRef("questions"), {
    ...data,
    createdAt: serverTimestamp(),
  });

  await updateDoc(documentRef("chapters", question.chapterId), { questionCount: increment(1) });

  return { ...question, id: ref.id };
}

export async function deleteQuestion(id: string): Promise<void> {
  const questionRef = documentRef("questions", id);
  const snapshot = await getDoc(questionRef);

  if (snapshot.exists()) {
    const questionData = snapshot.data() as Question;
    await deleteDoc(questionRef);
    if (questionData.chapterId) {
      await updateDoc(documentRef("chapters", questionData.chapterId), { questionCount: increment(-1) });
    }
  }
}

export async function bulkDeleteQuestions(ids: string[]): Promise<void> {
  const batch = writeBatch(ensureDb());
  ids.forEach((id) => batch.delete(documentRef("questions", id)));
  await batch.commit();
}

export async function bulkUpdateQuestions(ids: string[], data: Partial<Question>): Promise<void> {
  const batch = writeBatch(ensureDb());
  ids.forEach((id) => batch.update(documentRef("questions", id), data));
  await batch.commit();
}

export async function findOrCreateBook(title: string, color = "#0ea5e9"): Promise<Book> {
  const snapshot = await getDocs(query(collectionRef("books"), where("title", "==", title), limit(1)));
  if (!snapshot.empty) {
    return { id: snapshot.docs[0].id, ...(snapshot.docs[0].data() as Book) };
  }

  return saveBook({ title, color, coverUrl: "" });
}

export async function findOrCreateSubject(bookId: string, name: string): Promise<Subject> {
  const snapshot = await getDocs(
    query(collectionRef("subjects"), where("bookId", "==", bookId), where("name", "==", name), limit(1))
  );
  if (!snapshot.empty) {
    return { id: snapshot.docs[0].id, ...(snapshot.docs[0].data() as Subject) };
  }

  return saveSubject({ bookId, name });
}

export async function findOrCreateChapter(bookId: string, subjectId: string, number: number, name: string): Promise<Chapter> {
  const snapshot = await getDocs(
    query(
      collectionRef("chapters"),
      where("bookId", "==", bookId),
      where("subjectId", "==", subjectId),
      where("number", "==", number),
      limit(1)
    )
  );
  if (!snapshot.empty) {
    return { id: snapshot.docs[0].id, ...(snapshot.docs[0].data() as Chapter) };
  }

  return saveChapter({ bookId, subjectId, number, name, questionCount: 0 });
}

export async function getImages(): Promise<ImageRecord[]> {
  const snapshot = await getDocs(query(collectionRef("images"), orderBy("createdAt", "desc")));
  return snapshotToData<ImageRecord>(snapshot);
}

export async function saveImage(image: ImageRecord): Promise<ImageRecord> {
  const data = {
    name: image.name,
    bookId: image.bookId ?? "",
    subjectId: image.subjectId ?? "",
    chapterId: image.chapterId ?? "",
    imageUrl: image.imageUrl,
    createdAt: image.createdAt ?? serverTimestamp(),
  };

  if (image.id) {
    await updateDoc(documentRef("images", image.id), data);
    return image;
  }

  const ref = await addDoc(collectionRef("images"), data);
  return { ...image, id: ref.id };
}

export async function deleteImage(id: string): Promise<void> {
  await deleteDoc(documentRef("images", id));
}
