import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import InternRowActions from "@/components/interns/intern-row-actions";

export default async function InternsPage() {
  const supabase = await createClient();

  const { data: interns } = await supabase
    .from("employees")

    .select("*")
    .order("created_at", {
      ascending: false,
    });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Employees</h1>


        <Link
          href="/employees/new"

          className="bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          + Create Intern
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow border">
        <table className="w-full">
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
            {interns?.map((intern) => (
              <tr key={intern.id} className="border-b">
                <td className="p-3">
                  {intern.first_name} {intern.last_name}
                </td>

                <td className="p-3">{intern.email}</td>

                <td className="p-3">{intern.role}</td>

                <td className="p-3">{intern.status}</td>

                <td className="p-3">
                  <InternRowActions id={intern.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {interns?.length === 0 && (
          <div className="p-8 text-center text-slate-500">No interns found.</div>
        )}
      </div>
    </div>
  );
}

