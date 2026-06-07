"use server";

import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";

export async function ensureUserRole() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not authenticated");
  }

  // Use admin client to bypass RLS when checking user role
  const adminClient = createAdminClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  // Step 1: Authenticate via Supabase Auth (this is already validated by getUser())

  // Step 2: Check if user has role in musers table
  // According to your schema, the auth user id is stored in musers.id
  const { data: roleData, error: roleError } = await adminClient
    .from("musers")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  // User must have a role assigned in musers table
  if (roleError || !roleData?.role) {
    console.error(
      "User role not found in musers. Email:",
      user.email,
      "ID:",
      user.id,
      "Error:",
      roleError
    );
    throw new Error("User role not assigned. Please contact your administrator.");
  }


  return true;
}
