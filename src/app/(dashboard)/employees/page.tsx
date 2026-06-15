import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import EmployeeStatusCell from "@/components/employees/employee-status-cell";
import EmployeeRowActions from "@/components/employees/employee-row-actions";
import EmployeeRowLink from "@/components/employees/employee-row-link";
import EmployeesSearchClient from "./search-client";

export default async function EmployeesPage({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const supabase = await createClient();

  const qRaw = searchParams?.q;
  const q = Array.isArray(qRaw) ? qRaw[0] : qRaw;
  const qTrimmed = q?.trim() ?? "";





  let query = supabase.from("employees").select("*");
  if (qTrimmed) {
    query = query.or(
      `first_name.ilike.%${qTrimmed}%,last_name.ilike.%${qTrimmed}%,email.ilike.%${qTrimmed}%,role.ilike.%${qTrimmed}%,intern_code.ilike.%${qTrimmed}%`
    );
  }



  const { data: employees } = await query.order("created_at", { ascending: false });


  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
        <div className="flex-1">
          <h1 className="text-2xl font-bold">Employees</h1>
        </div>

        <EmployeesSearchClient />

        <Link
          href="/employees/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-md sm:ml-2"
        >
          + Create Employee
        </Link>
      </div>


      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Email</th>
                <th className="text-left p-3">Role</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees?.map((employee) => {
                const fullName = `${employee.first_name ?? ""} ${
                  employee.last_name ?? ""
                }`.trim();

                return (
                  <tr key={employee.id} className="border-b align-top cursor-pointer hover:bg-slate-50">
                    <td className="p-3">
                      <EmployeeRowLink id={employee.id}>
                        {fullName || "-"}
                      </EmployeeRowLink>
                    </td>
                    <td className="p-3">
                      <EmployeeRowLink id={employee.id}>
                        {employee.email ?? "-"}
                      </EmployeeRowLink>
                    </td>
                    <td className="p-3">
                      <EmployeeRowLink id={employee.id}>
                        {employee.role ?? "-"}
                      </EmployeeRowLink>
                    </td>
                    <td className="p-3">
                      <EmployeeStatusCell employee={employee} />
                    </td>
                    <td className="p-3">
                      <EmployeeRowActions id={employee.id} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {employees?.length === 0 && (
          <div className="p-8 text-center text-slate-500">No employees found.</div>
        )}
      </div>
    </div>
  );
}

