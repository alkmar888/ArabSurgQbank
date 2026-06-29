import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

export type AppUser = {
  uid: string;
  email: string;
  name: string;
  createdAt?: any;
};

function ensureAuth() {
  if (!auth) {
    throw new Error(
      "Firebase auth is unavailable because one or more NEXT_PUBLIC_FIREBASE_* environment variables are missing."
    );
  }

  return auth;
}

export async function registerWithEmail(email: string, password: string, name: string) {
  const firebaseAuth = ensureAuth();
  const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
  if (firebaseAuth.currentUser && name) {
    await updateProfile(firebaseAuth.currentUser, { displayName: name });
  }
  await createUserProfile(credential.user, { name });
  return await getUserProfile(credential.user.uid);
}

export async function loginWithEmail(email: string, password: string) {
  const firebaseAuth = ensureAuth();
  return await signInWithEmailAndPassword(firebaseAuth, email, password);
}

export async function signInWithGoogle() {
  const firebaseAuth = ensureAuth();
  const provider = new GoogleAuthProvider();
  return await signInWithPopup(firebaseAuth, provider);
}

export async function logout() {
  const firebaseAuth = ensureAuth();
  await signOut(firebaseAuth);
}

export async function sendResetPassword(email: string) {
  const firebaseAuth = ensureAuth();
  await sendPasswordResetEmail(firebaseAuth, email);
}

function ensureFirestore() {
  if (!db) {
    throw new Error(
      "Firebase Firestore is unavailable because one or more NEXT_PUBLIC_FIREBASE_* environment variables are missing."
    );
  }

  return db;
}

export async function getUserProfile(uid: string): Promise<AppUser | null> {
  const firestore = ensureFirestore();
  const userRef = doc(firestore, "users", uid);
  const result = await getDoc(userRef);
  return result.exists() ? (result.data() as AppUser) : null;
}

export async function createUserProfile(user: User, extra: Partial<AppUser> = {}) {
  const firestore = ensureFirestore();
  const userRef = doc(firestore, "users", user.uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email ?? "",
      name: user.displayName ?? extra.name ?? "",
      createdAt: serverTimestamp(),
      ...extra,
    });
    return;
  }

  return;
}
