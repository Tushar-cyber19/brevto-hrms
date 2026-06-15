"use client";

import Link from "next/link";

import EmployeeDeleteConfirmAction from "@/components/employees/employee-delete-confirm-action";
import EmployeeViewAction from "@/components/employees/employee-view-action";

export default function EmployeeRowActions({
  id,
}: {
  id: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <EmployeeViewAction id={id} />

      <Link
        href={`/employees/${id}/edit`}
        className="px-3 py-1 rounded border text-sm"
      >
        Edit
      </Link>

      <EmployeeDeleteConfirmAction id={id} />
    </div>
  );
}


