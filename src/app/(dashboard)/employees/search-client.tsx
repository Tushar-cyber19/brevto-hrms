"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function EmployeesSearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [q, setQ] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    setQ(searchParams.get("q") ?? "");
  }, [searchParams]);

  const submit = () => {
    const next = new URLSearchParams(searchParams.toString());
    if (!q.trim()) next.delete("q");
    else next.set("q", q.trim());
    router.push(`/employees?${next.toString()}`);
    router.refresh();
  };

  return (
    <div className="flex-1">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") submit();
        }}
        placeholder="Search employees..."
        className="w-full border p-2 rounded-md"
      />
    </div>
  );
}

