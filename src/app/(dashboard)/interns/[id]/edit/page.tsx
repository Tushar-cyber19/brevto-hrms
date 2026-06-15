import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import InternEditForm from "@/components/interns/intern-edit-form";

export default async function EditInternPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = await createClient();

  const { data: intern, error } = await supabase
    .from("interns")
    .select("*")
    .eq("id", params.id)
    .single();

  if (error || !intern) {
    return notFound();
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Edit Intern</h1>
      <InternEditForm intern={intern} />
    </div>
  );
}

