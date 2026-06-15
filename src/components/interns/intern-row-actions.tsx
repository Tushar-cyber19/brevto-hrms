"use client";

import Link from "next/link";
import { useState } from "react";

export default function InternRowActions({
  id,
}: {
  id: string;
}) {
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Link
        href={`/interns/${id}/edit`}
        className="px-3 py-1 rounded border text-sm"
      >
        Edit
      </Link>

      <button
        type="button"
        onClick={() => setLoading(true)}
        disabled={loading}
        className="px-3 py-1 rounded bg-red-600 text-white text-sm disabled:opacity-50"
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
}
