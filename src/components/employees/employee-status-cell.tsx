"use client";

type EmployeeRow = {
  id: string;
  status?: string | null;
};

export default function EmployeeStatusCell({
  employee,
}: {
  employee: EmployeeRow;
}) {
  return (
    <div className="flex items-center gap-3">
      <div>{employee.status ?? "-"}</div>
    </div>
  );
}





