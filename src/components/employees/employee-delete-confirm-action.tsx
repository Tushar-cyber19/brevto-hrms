"use client";

import { useState } from "react";
import { employeeService } from "@/services/employee.service";

export default function EmployeeDeleteConfirmAction({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [phrase, setPhrase] = useState("");
  const [loading, setLoading] = useState(false);
  const REQUIRED = "delete";

  const close = () => {
    if (loading) return;
    setOpen(false);
    setPhrase("");
  };

  const onDelete = async () => {
    if (phrase !== REQUIRED) return;

    setLoading(true);
    try {
      const res = await employeeService.delete(id);
      if (res?.error) {
        alert(res.error.message);
        return;
      }
      // Let parent (server component) refetch via navigation refresh
      window.location.assign("/employees");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className ?? "px-3 py-1 rounded bg-red-600 text-white text-sm disabled:opacity-50"}
        disabled={loading}
      >
        {loading ? "Deleting..." : "Delete"}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-4 border-b">
              <div className="font-semibold text-slate-900">Confirm deletion</div>
              <div className="text-sm text-slate-600 mt-1">
                This will permanently delete the employee. Type <span className="font-mono">delete</span> to continue.
              </div>
            </div>

            <div className="p-4 space-y-3">
              <label className="block text-sm font-medium text-slate-700" htmlFor={`delete-${id}`}>
                Confirmation
              </label>
              <input
                id={`delete-${id}`}
                value={phrase}
                onChange={(e) => setPhrase(e.target.value)}
                placeholder="Type delete"
                className="w-full border rounded-md px-3 py-2"
                disabled={loading}
              />

              <div className="text-xs text-slate-500">
                Required phrase: <span className="font-mono">delete</span>
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={close}
                  className="px-3 py-1 rounded border text-sm hover:bg-slate-50"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={onDelete}
                  disabled={loading || phrase !== REQUIRED}
                  className="px-3 py-1 rounded bg-red-600 text-white text-sm disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

