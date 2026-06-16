"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { employeeService } from "@/services/employee.service";
import { EmployeeSchema, type EmployeeFormData } from "@/lib/validations/employee";
import { toast } from "sonner";
import { generateInternCode } from "@/lib/utils/generateInternCode";

interface EmployeeProps {

  employee: {
    id: string;
    first_name?: string;
    last_name?: string;
    email?: string;
    phone?: string;
    college?: string;
    university?: string;
    role?: string;
    department_id?: string;
    stipend?: number;
    start_date?: string;
    end_date?: string;
    status?: string;
    notes?: string;
    manager_id?: string;
    intern_code?: string;
  };
}

export default function EmployeeEditForm({ employee }: EmployeeProps) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(EmployeeSchema) as any,
    mode: "onChange",

    defaultValues: {

      first_name: employee.first_name ?? "",
      last_name: employee.last_name ?? "",
      email: employee.email ?? "",
      phone: employee.phone ?? "",
      college: employee.college ?? "",
      university: employee.university ?? "",
      role: employee.role ?? "",
      department_id: employee.department_id ?? null,
      stipend: employee.stipend ?? 0,
      start_date: employee.start_date ?? "",
      end_date: employee.end_date ?? null,
      status: (employee.status as EmployeeFormData["status"]) ?? "SELECTED",

      notes: (employee.notes as EmployeeFormData["notes"]) ?? null,


      manager_id: employee.manager_id ?? null,
      intern_code: employee.intern_code,
    },
  });

  // Lock emp/int code and keep it consistent with role.
  const role = watch("role");
  const generatedCode = generateInternCode(role === "Intern" ? "int" : "emp");

  const internCodeValue = watch("intern_code");


  // Keep form state consistent with generated code.
  if (internCodeValue !== generatedCode) {
    setValue("intern_code", generatedCode, { shouldValidate: true });
  }






  const onSubmit = async (data: EmployeeFormData) => {
    try {
      const payload = {
        ...data,
        stipend: Number(data.stipend),
      };

      const { error } = await employeeService.update(employee.id, payload);

      if (error) {
        toast.error(error.message || "Failed to update employee");
        return;
      }

      toast.success("Employee updated successfully!");
      router.push("/employees");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred";
      toast.error(message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Personal Information Section */}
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
              <p className="text-sm text-red-600 mt-1">{errors.last_name.message}</p>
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
              type="email"
              placeholder="Email"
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

      {/* Education Information Section */}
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

      {/* Employment Details Section */}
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
              <option value="INACTIVE">Inactive</option>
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
              placeholder="0"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.stipend && (
              <p className="text-sm text-red-600 mt-1">{errors.stipend.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Department ID
            </label>
            <input
              {...register("department_id")}
              placeholder="Department ID"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Dates Section */}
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
              End Date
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

      {/* Additional Information Section */}
      <div className="bg-white rounded-lg p-6 border border-slate-200">
        <h2 className="text-lg font-semibold mb-4 text-slate-900">Additional Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Manager ID
            </label>
            <input
              {...register("manager_id")}
              placeholder="Manager ID"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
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
            Notes
          </label>
          <textarea
            {...register("notes")}
            placeholder="Additional notes"
            rows={4}
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 bg-slate-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed transition"
        >
          {isSubmitting ? "Saving..." : "Save Changes"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 bg-slate-200 text-slate-900 px-6 py-2 rounded-lg font-medium hover:bg-slate-300 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

