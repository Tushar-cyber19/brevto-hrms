import { createClient } from "@/lib/supabase/client";

export const internService = {
  async getAll() {
    const supabase = createClient();

    return supabase
      .from("employees")
      .select("*")

      .order("created_at", {
        ascending: false,
      });
  },

  async create(data: Record<string, unknown>) {
    const supabase = createClient();

    return supabase
      .from("employees")
      .insert(data);

  },

  async delete(id: string) {
    const supabase = createClient();

    return supabase
      .from("employees")
      .delete()

      .eq("id", id);
  },

  async update(id: string, data: Record<string, unknown>) {
    const supabase = createClient();

    return supabase
      .from("employees")
      .update(data)

      .eq("id", id);
  },
};
