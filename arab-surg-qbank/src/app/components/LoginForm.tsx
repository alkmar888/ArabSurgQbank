"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginWithEmail } from "../../lib/firebaseAuth";

const firebaseNotConfiguredMessage = "Firebase is not configured";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginWithEmail(email, password);
      router.push("/dashboard");
    } catch (err: any) {
      if (err?.message?.includes("Firebase auth is unavailable")) {
        setError(firebaseNotConfiguredMessage);
      } else if (err?.code === "auth/user-not-found" || err?.code === "auth/wrong-password") {
        setError("Invalid email or password.");
      } else if (err?.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError(err?.message || "Unable to sign in. Please check your credentials.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-300">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          placeholder="you@example.com"
          className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-slate-300">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          placeholder="Enter your password"
          className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="inline-flex items-center gap-3 text-sm text-slate-300">
          <input type="checkbox" className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-cyan-500 focus:ring-cyan-500" />
          Remember me
        </label>
        <a href="#" className="text-sm font-medium text-cyan-300 transition hover:text-white">
          Forgot password?
        </a>
      </div>

      <div className="space-y-4">
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Login"}
        </button>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-full border border-slate-700 bg-slate-900/90 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="h-5 w-5 rounded-full bg-white" />
          Continue with Google
        </button>
      </div>

      {error ? <p className="text-sm text-rose-400">{error}</p> : null}

      <p className="text-center text-sm text-slate-400">
        New to ArabSurgQBank?{' '}
        <a href="/register" className="font-semibold text-cyan-300 transition hover:text-white">
          Create an account
        </a>
      </p>
    </form>
  );
}
