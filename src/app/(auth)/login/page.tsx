"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { ensureUserRole } from "@/app/(auth)/login/actions";
// Force dynamic rendering - required for proper cookie/session handling
export const dynamic = "force-dynamic";
export default function LoginPage() {
  const router = useRouter();

  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: signInError, data } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        const errorMessage = signInError.message || "Sign in failed. Please try again.";
        setError(errorMessage);
        toast.error(errorMessage);
        setLoading(false);
        return;
      }

      if (!data.session) {
        setError("No session created");
        toast.error("No session created");
        setLoading(false);
        return;
      }

      // Set session expiry to 2 hours (7200 seconds)
      const expiresIn = 2 * 60 * 60; // 2 hours in seconds
      const expiresAt = new Date(Date.now() + expiresIn * 1000);
      
      // Store session expiry time
      sessionStorage.setItem("session_expires_at", expiresAt.toISOString());
      sessionStorage.setItem("session_duration", String(expiresIn));

      // Verify user exists in database
      await ensureUserRole();

      toast.success("Signed in successfully! Session will expire in 2 hours.");
      
      // Refresh the router to revalidate auth state and establish server-side session
      router.refresh();
      
      // Wait a bit for refresh to complete, then navigate
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Navigate to dashboard
      router.push("/dashboard");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred";
      console.error("Login error:", errorMessage);
      setError(errorMessage);
      toast.error(errorMessage);
      setLoading(false);
    }
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 px-4" suppressHydrationWarning>
      <div className="w-full max-w-md bg-white border rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-semibold">Login</h1>
        <p className="text-sm text-zinc-600 mt-1">
          Sign in to continue.
        </p>

        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-zinc-700">Email</span>
            <input
              className="border rounded px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              required
              suppressHydrationWarning
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-zinc-700">Password</span>
            <input
              className="border rounded px-3 py-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete="current-password"
              required
              minLength={6}
              suppressHydrationWarning
            />
          </label>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="bg-black text-white rounded px-4 py-2 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-4 flex items-center justify-between">
          <a
            href="/reset-password"
            className="text-sm text-blue-600 hover:underline"
          >
            Forgot password?
          </a>
        </div>
      </div>
    </div>
  );
}





