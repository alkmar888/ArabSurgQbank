"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../lib/firebase";

export default function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!auth) {
      setChecking(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push("/");
      }
      setChecking(false);
    });

    return unsubscribe;
  }, [router]);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#040a15] text-slate-200">
        <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 text-center shadow-xl shadow-slate-950/30">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Authenticating</p>
          <p className="mt-4 text-lg font-semibold text-white">Redirecting to login if needed...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
