"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function UpdatePasswordInner() {
  const supabase = createClient();
  const searchParams = useSearchParams();

  // NOTE: Supabase reset flow redirects back with access_token in the URL.
  // Keep this client-only to avoid suspense/prerender issues.
  const access_token = searchParams.get("access_token") || "";


  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const canSubmit = useMemo(
    () => !!access_token && password.length >= 6,
    [access_token, password]
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    // NOTE:
    // Supabase password reset redirects back to this page.
    // The token handling is done by Supabase's reset flow.
    // With current client libs, we update the user using the session
    // established by the reset redirect.
    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess("Password updated. You can now login.");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm bg-white border rounded p-6 flex flex-col gap-4"
      >
        <h1 className="text-xl font-semibold">Update Password</h1>

        {access_token ? (
          <p className="text-sm text-zinc-600">Set a new password.</p>
        ) : (
          <p className="text-sm text-red-600">
            Missing reset token. Please use the reset link from your email.
          </p>
        )}

        <label className="flex flex-col gap-1">
          <span className="text-sm text-zinc-700">New password</span>
          <input
            className="border rounded px-3 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
            minLength={6}
          />
        </label>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        {success ? (
          <p className="text-sm text-emerald-700">{success}</p>
        ) : null}

        <button
          type="submit"
          disabled={!canSubmit || loading}
          className="bg-black text-white rounded px-4 py-2 disabled:opacity-60"
        >
          {loading ? "Updating..." : "Update password"}
        </button>

        <a
          href="/login"
          className="text-sm text-blue-600 hover:underline mt-2"
        >
          Back to login
        </a>
      </form>
    </div>
  );
}

