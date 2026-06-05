import { createClient } from "@/lib/supabase/client";

export const internService = {
  async getAll() {
    const supabase = createClient();

    return supabase
      .from("interns")
      .select("*")
      .order("created_at", {
        ascending: false,
      });
  },

  async create(data: any) {
    const supabase = createClient();

    return supabase
      .from("interns")
      .insert(data);
  },

  async delete(id: string) {
    const supabase = createClient();

    return supabase
      .from("interns")
      .delete()
      .eq("id", id);
  },
};