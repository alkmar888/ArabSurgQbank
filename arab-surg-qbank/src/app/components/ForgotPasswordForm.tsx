"use client";

import { useState } from "react";
import { sendResetPassword } from "../../lib/firebaseAuth";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("idle");
    setMessage("");

    try {
      await sendResetPassword(email);
      setStatus("sent");
      setMessage("Password reset email sent. Check your inbox.");
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Unable to send reset email.");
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

      <button
        type="submit"
        className="flex w-full items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
      >
        Send reset email
      </button>

      {message ? (
        <p className={`text-sm ${status === "sent" ? "text-emerald-400" : "text-rose-400"}`}>{message}</p>
      ) : null}
    </form>
  );
}
