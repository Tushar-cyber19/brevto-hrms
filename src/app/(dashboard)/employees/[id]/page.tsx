import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function EmployeeDetailsPage({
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
    return (
      <div className="p-8">
        <div className="text-slate-600">Employee not found.</div>
      </div>
    );
  }

  const entries = Object.entries(employee).filter(([key]) => key !== "id");
  const fullName = `${employee.first_name ?? ""} ${employee.last_name ?? ""}`.trim();

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/employees"
          className="inline-flex items-center justify-center w-9 h-9 rounded-md border hover:bg-slate-50"
          aria-label="Back to employees"
        >
          <span aria-hidden>←</span>
        </Link>
        <h1 className="text-2xl font-bold">{fullName || "Employee"}</h1>
      </div>

      <div className="rounded-lg shadow border overflow-hidden bg-white">
        <div className="p-4 border-b bg-slate-50">
          <div className="text-sm text-slate-500">Status</div>
          <div className="font-semibold">{employee.status ?? "-"}</div>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {entries.map(([key, value]) => (
              <div key={key} className="text-sm">
                <div className="text-slate-500">{key}</div>
                <div className="break-words">{String(value ?? "-")}</div>
              </div>
            ))}
          </div>
        </div>
      </div>


    </div>
  );
}


