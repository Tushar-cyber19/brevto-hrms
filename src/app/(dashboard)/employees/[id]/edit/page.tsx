import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import EmployeeEditForm from "@/components/employees/employee-edit-form";

export default async function EditEmployeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: employee, error } = await supabase
    .from("employees")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !employee) {
    return notFound();
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/employees"
          className="inline-flex items-center justify-center w-9 h-9 rounded-md border hover:bg-slate-50"
          aria-label="Back to employees"
        >
          <span aria-hidden>←</span>
        </Link>
        <h1 className="text-2xl font-bold">Edit Employee</h1>
      </div>

      <EmployeeEditForm employee={employee} />
    </div>
  );
}

