"use client";

import { useRouter } from "next/navigation";

export default function EmployeeViewAction({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push(`/employees/${id}`)}
      className={className ?? "px-3 py-1 rounded border text-sm hover:bg-slate-50"}
    >
      View
    </button>
  );
}

