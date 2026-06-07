import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";

export type AppUserRole = "admin" | "hr" | "manager";

export async function getUserRole() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // Use admin/service client so middleware can read musers regardless of RLS.
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.error("[getUserRole] Missing SUPABASE_SERVICE_ROLE_KEY env var");
    return null;
  }

  const adminClient = createAdminClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const { data, error } = await adminClient
    .from("musers")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    console.error("[getUserRole] musers role fetch error:", error);
    return null;
  }
  if (!data?.role) {
    console.error("[getUserRole] No musers.role found for userId:", user.id);
    return null;
  }

  const roleRaw = String(data.role);
  const role = roleRaw.trim().toLowerCase();

  if (role !== "admin" && role !== "hr" && role !== "manager") {
    console.error("[getUserRole] Unexpected role value:", { roleRaw, role });
    return null;
  }

  return role as AppUserRole;
}


