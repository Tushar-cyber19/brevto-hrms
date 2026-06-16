"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useWatch } from "react-hook-form";

import { employeeService } from "@/services/employee.service";
import { EmployeeSchema, type EmployeeFormData } from "@/lib/validations/employee";
import { generateInternCode } from "@/lib/utils/generateInternCode";

export default function EmployeeForm() {
  // Add Employee (create) form

  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    control,

    formState: { isSubmitting, errors },
  } = useForm<EmployeeFormData>({

    resolver: zodResolver(EmployeeSchema) as unknown as any,
    mode: "onChange",
    defaultValues: {
      status: "SELECTED",
      department_id: null,
      manager_id: null,
      end_date: null,
      notes: null,
    },
  });

  const role = useWatch({ control, name: "role" });

  // Auto-fill code reactively when Role changes (kept non-editable).
  useEffect(() => {
    const generatedCode = generateInternCode(role === "Intern" ? "int" : "emp");
    setValue("intern_code", generatedCode, { shouldValidate: true });
  }, [role, setValue]);

  const onSubmit = async (data: EmployeeFormData) => {
    // DB will auto-generate `id` (UUID). Do not send empty string/undefined for UUID columns.
    const payload: Record<string, unknown> = {
      ...data,
    };



    const departmentId =
      typeof payload.department_id === "string" ? payload.department_id.trim() : "";
    const managerId =
      typeof payload.manager_id === "string" ? payload.manager_id.trim() : "";

    const notes = typeof payload.notes === "string" ? payload.notes.trim() : "";
    const endDateRaw = payload.end_date;
    const endDate = typeof endDateRaw === "string" ? endDateRaw : "";


    const cleanedPayload: Record<string, unknown> = {
      ...payload,
      ...(departmentId ? { department_id: departmentId } : { department_id: null }),
      ...(managerId ? { manager_id: managerId } : { manager_id: null }),
      ...(notes ? { notes } : { notes: null }),
      ...(endDate ? { end_date: endDate } : { end_date: null }),
    };

    // Supabase/Postgres rejects "" for uuid columns.
    if (cleanedPayload.department_id === "") delete cleanedPayload.department_id;
    if (cleanedPayload.manager_id === "") delete cleanedPayload.manager_id;

    const res = await employeeService.create(cleanedPayload);



    if (res?.error) {
      alert(res.error.message);
      return;
    }

    router.push("/employees");
    router.refresh();
  };


  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="bg-white rounded-lg p-6 border border-slate-200">
        <h2 className="text-lg font-semibold mb-4 text-slate-900">Personal Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              First Name *
            </label>
            <input
              {...register("first_name")}
              placeholder="First Name"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.first_name && (
              <p className="text-sm text-red-600 mt-1">{errors.first_name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Last Name
            </label>
            <input
              {...register("last_name")}
              placeholder="Last Name"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.last_name && (
              <p className="text-sm text-red-600 mt-1">{errors.last_name?.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email *
            </label>
            <input
              {...register("email")}
              placeholder="Email"
              type="email"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Phone *
            </label>
            <input
              {...register("phone")}
              placeholder="Phone"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.phone && (
              <p className="text-sm text-red-600 mt-1">{errors.phone.message}</p>
            )}
          </div>
        </div>
      </div>



      {/* Education + Employment + Dates + Additional info */}
      <div className="bg-white rounded-lg p-6 border border-slate-200">
        <h2 className="text-lg font-semibold mb-4 text-slate-900">Education Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              College *
            </label>
            <input
              {...register("college")}
              placeholder="College"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.college && (
              <p className="text-sm text-red-600 mt-1">{errors.college.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              University *
            </label>
            <input
              {...register("university")}
              placeholder="University"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.university && (
              <p className="text-sm text-red-600 mt-1">{errors.university.message}</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 border border-slate-200">
        <h2 className="text-lg font-semibold mb-4 text-slate-900">Employment Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Role *
            </label>
            <select
              {...register("role")}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              <option value="">Select a role</option>
              <option value="HR Manager">HR Manager</option>
              <option value="Role Add Manager">Role Add Manager</option>
              <option value="Team Lead">Team Lead</option>
              <option value="Employee">Employee</option>
              <option value="Intern">Intern</option>
            </select>
            {errors.role && (
              <p className="text-sm text-red-600 mt-1">{errors.role.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Status *
            </label>
            <select
              {...register("status")}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              <option value="SELECTED">Selected</option>
              <option value="ACTIVE">Active</option>
              <option value="TERMINATED">Terminated</option>
              <option value="COMPLETED">Completed</option>
            </select>
            {errors.status && (
              <p className="text-sm text-red-600 mt-1">{errors.status.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Stipend / Annual Salary *
            </label>
            <input
              {...register("stipend")}
              type="number"
              min={0}
              placeholder="0"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.stipend && (
              <p className="text-sm text-red-600 mt-1">{errors.stipend.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Department ID (optional)
            </label>
            <input
              {...register("department_id")}
              placeholder="Department ID"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 border border-slate-200">
        <h2 className="text-lg font-semibold mb-4 text-slate-900">Dates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Start Date *
            </label>
            <input
              {...register("start_date")}
              type="date"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.start_date && (
              <p className="text-sm text-red-600 mt-1">{errors.start_date.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              End Date (optional)
            </label>
            <input
              {...register("end_date")}
              type="date"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.end_date && (
              <p className="text-sm text-red-600 mt-1">{errors.end_date.message}</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 border border-slate-200">
        <h2 className="text-lg font-semibold mb-4 text-slate-900">Additional Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Manager ID (optional)
            </label>
            <input
              {...register("manager_id")}
              placeholder="Manager ID"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.manager_id && (
              <p className="text-sm text-red-600 mt-1">{errors.manager_id.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Emp/Int Code
            </label>
            <input
              {...register("intern_code")}
              placeholder="Emp/Int code"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
              disabled
              title="Generated automatically"
            />
          </div>

        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Notes (optional)
          </label>
          <textarea
            {...register("notes")}
            placeholder="Additional notes"
            rows={4}
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
      </div>


      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-black text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {isSubmitting ? "Saving..." : "Save Employee"}
      </button>
    </form>
  );
}

