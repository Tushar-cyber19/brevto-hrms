"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      // Where the user will be redirected after clicking the reset link.
      // Supabase expects an absolute URL.
      redirectTo:
        (process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000") +
        "/update-password",
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage("Password reset email sent. Check your inbox.");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm bg-white border rounded p-6 flex flex-col gap-4"
      >
        <h1 className="text-xl font-semibold">Reset Password</h1>

        <label className="flex flex-col gap-1">
          <span className="text-sm text-zinc-700">Email</span>
          <input
            className="border rounded px-3 py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
        </label>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        {message ? <p className="text-sm text-emerald-700">{message}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white rounded px-4 py-2 disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send reset email"}
        </button>
      </form>
    </div>
  );
}

