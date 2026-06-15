"use client";

import Link from "next/link";

export default function EmployeeRowLink({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={`/employees/${id}`}
      className="block"
>
      {children}
    </Link>
  );
}

