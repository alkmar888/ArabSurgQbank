"use client";

import { useRouter } from "next/navigation";
import { logout } from "../../lib/firebaseAuth";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="rounded-full border border-slate-700 bg-slate-900/90 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-500 hover:text-white"
    >
      Logout
    </button>
  );
}
