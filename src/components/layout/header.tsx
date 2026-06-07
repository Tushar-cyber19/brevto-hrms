"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function Header() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  async function onLogout() {
    startTransition(async () => {
      await fetch("/logout", { method: "POST" });
      router.push("/login");
    });
  }

  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6">
      <h2 className="font-semibold text-lg">
        Brevto Internship Management System
      </h2>

      <button
        type="button"
        onClick={onLogout}
        disabled={isPending}
        className="px-4 py-2 rounded-md bg-red-500 text-white disabled:opacity-60"
      >
        Logout
      </button>
    </header>
  );
}

