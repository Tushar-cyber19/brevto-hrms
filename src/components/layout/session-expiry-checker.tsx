"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SessionExpiryChecker() {
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();

    const checkSessionExpiry = async () => {
      const expiresAtStr = sessionStorage.getItem("session_expires_at");
      
      if (!expiresAtStr) return;

      const expiresAt = new Date(expiresAtStr);
      const now = new Date();

      if (now >= expiresAt) {
        // Session expired, logout
        await supabase.auth.signOut();
        sessionStorage.removeItem("session_expires_at");
        sessionStorage.removeItem("session_duration");
        router.push("/login");
        return;
      }

      // Check again in 1 minute
      const timeUntilExpiry = expiresAt.getTime() - now.getTime();
      const checkInterval = Math.min(60000, timeUntilExpiry); // Check every 1 minute or time until expiry
      
      setTimeout(checkSessionExpiry, checkInterval);
    };

    checkSessionExpiry();
  }, [router]);

  return null;
}
