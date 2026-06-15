"use client";

export default function InternEditForm({
  intern,
}: {
  intern: Record<string, unknown> & { id: string };
}) {
  return (
    <div className="bg-white rounded-lg p-6 border border-slate-200">
      <h2 className="text-lg font-semibold mb-4">Edit Intern</h2>
      <p className="text-slate-600">Intern edit form component - Coming soon</p>
      <p className="text-sm text-slate-500 mt-2">Intern ID: {intern.id}</p>
    </div>
  );
}
